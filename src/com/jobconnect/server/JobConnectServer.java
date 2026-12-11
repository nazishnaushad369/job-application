package com.jobconnect.server;

import com.jobconnect.model.*;
import com.jobconnect.repository.*;
import com.jobconnect.service.UserService;
import com.jobconnect.util.JsonUtil;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

/**
 * JobConnectServer.java
 * Package: com.jobconnect.server
 * High-performance, zero-dependency HTTP REST API & Web Server for JobConnect.
 * Exposes JSON REST endpoints and serves portal static files.
 */
public class JobConnectServer {
    public static final int DEFAULT_PORT = 8080;
    private final HttpServer server;
    private final int port;
    private final UserService userService = new UserService();
    private final Path webRoot = Paths.get(".").toAbsolutePath().normalize();

    public JobConnectServer(int port) throws IOException {
        this.port = port;
        this.server = HttpServer.create(new InetSocketAddress(port), 0);
        setupRoutes();
        this.server.setExecutor(java.util.concurrent.Executors.newCachedThreadPool());
    }

    private void setupRoutes() {
        // API routes
        server.createContext("/api/", new ApiHandler());

        // Static files root handler
        server.createContext("/", new StaticFileHandler());
    }

    public void start() {
        server.start();
        System.out.println("[JobConnect] Server started successfully on port " + port);
        System.out.println("[JobConnect] Connected to database: jobconnect.db (SQLite via JDBC)");
        System.out.println("[JobConnect] Web Application URL: http://localhost:" + port);
    }

    public void stop() {
        server.stop(0);
        System.out.println("[JobConnectServer] Server stopped.");
    }

    // ----------------------------------------------------
    // REST API HANDLER
    // ----------------------------------------------------
    private class ApiHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            // Apply CORS headers to all responses
            addCorsHeaders(exchange);

            String method = exchange.getRequestMethod().toUpperCase();
            if ("OPTIONS".equals(method)) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }

            String path = exchange.getRequestURI().getPath(); // e.g. /api/jobs or /api/auth/login
            String subPath = path.substring(5); // strip "/api/"
            if (subPath.endsWith("/")) {
                subPath = subPath.substring(0, subPath.length() - 1);
            }

            String body = readRequestBody(exchange);
            Map<String, Object> bodyMap = JsonUtil.parseMap(body);
            Map<String, String> queryParams = parseQueryParams(exchange.getRequestURI().getRawQuery());

            try {
                // Route dispatching
                if (subPath.equals("health")) {
                    Map<String, Object> res = new HashMap<>();
                    res.put("status", "ok");
                    res.put("database", "SQLite Connected");
                    res.put("time", new Date().toString());
                    sendJsonResponse(exchange, 200, res);
                    return;
                }

                // --- AUTHENTICATION ---
                if (subPath.equals("auth/login") && "POST".equals(method)) {
                    handleLogin(exchange, bodyMap);
                    return;
                }

                if (subPath.equals("auth/register") && "POST".equals(method)) {
                    handleRegister(exchange, bodyMap);
                    return;
                }

                // --- USERS ---
                if (subPath.equals("users") && "GET".equals(method)) {
                    String role = queryParams.get("role");
                    List<User> list = (role != null && !role.isEmpty()) ?
                            UserRepository.getUsersByRole(role) : UserRepository.getAllUsers();
                    sendJsonResponse(exchange, 200, list);
                    return;
                }

                if (subPath.equals("users/profile") && ("PUT".equals(method) || "POST".equals(method))) {
                    handleUpdateProfile(exchange, bodyMap);
                    return;
                }

                if (subPath.equals("users/block") && ("PUT".equals(method) || "POST".equals(method))) {
                    String email = JsonUtil.getString(bodyMap, "email", "");
                    boolean blocked = UserRepository.toggleBlockUser(email);
                    Map<String, Object> res = new HashMap<>();
                    res.put("success", true);
                    res.put("blocked", blocked);
                    sendJsonResponse(exchange, 200, res);
                    return;
                }

                // --- COMPANIES ---
                if (subPath.equals("companies")) {
                    if ("GET".equals(method)) {
                        sendJsonResponse(exchange, 200, CompanyRepository.getAllCompanies());
                        return;
                    } else if ("POST".equals(method) || "PUT".equals(method)) {
                        Company c = mapToCompany(bodyMap);
                        CompanyRepository.saveCompany(c);
                        sendJsonResponse(exchange, 200, c);
                        return;
                    }
                }

                // --- JOBS ---
                if (subPath.equals("jobs")) {
                    if ("GET".equals(method)) {
                        sendJsonResponse(exchange, 200, JobRepository.getAllJobs());
                        return;
                    } else if ("POST".equals(method) || "PUT".equals(method)) {
                        Job job = mapToJob(bodyMap);
                        Job saved = JobRepository.saveJob(job);
                        sendJsonResponse(exchange, 200, saved);
                        return;
                    }
                }

                if (subPath.startsWith("jobs/")) {
                    String idStr = subPath.substring(5);
                    if (idStr.endsWith("/toggle") && ("PUT".equals(method) || "POST".equals(method))) {
                        int id = Integer.parseInt(idStr.substring(0, idStr.indexOf("/toggle")));
                        Boolean status = JobRepository.toggleJobActive(id);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", status != null);
                        res.put("active", status);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }

                    int jobId = Integer.parseInt(idStr);
                    if ("GET".equals(method)) {
                        Job j = JobRepository.getJobById(jobId);
                        if (j != null) sendJsonResponse(exchange, 200, j);
                        else sendError(exchange, 404, "Job not found");
                        return;
                    } else if ("DELETE".equals(method)) {
                        boolean ok = JobRepository.deleteJob(jobId);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }
                }

                // --- APPLICATIONS ---
                if (subPath.equals("applications")) {
                    if ("GET".equals(method)) {
                        sendJsonResponse(exchange, 200, ApplicationRepository.getAllApplications());
                        return;
                    } else if ("POST".equals(method) || "PUT".equals(method)) {
                        Application app = mapToApplication(bodyMap);
                        boolean ok = ApplicationRepository.saveApplication(app);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        res.put("application", app);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }
                }

                if (subPath.startsWith("applications/")) {
                    String appId = subPath.substring(13);
                    if (appId.endsWith("/status") && ("PUT".equals(method) || "POST".equals(method))) {
                        String realId = appId.substring(0, appId.indexOf("/status"));
                        String status = JsonUtil.getString(bodyMap, "status", "Applied");
                        boolean ok = ApplicationRepository.updateApplicationStatus(realId, status);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }

                    if ("GET".equals(method)) {
                        Application app = ApplicationRepository.getApplicationById(appId);
                        if (app != null) sendJsonResponse(exchange, 200, app);
                        else sendError(exchange, 404, "Application not found");
                        return;
                    } else if ("DELETE".equals(method)) {
                        boolean ok = ApplicationRepository.deleteApplication(appId);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }
                }

                // --- INTERVIEWS ---
                if (subPath.equals("interviews")) {
                    if ("GET".equals(method)) {
                        sendJsonResponse(exchange, 200, InterviewRepository.getAllInterviews());
                        return;
                    } else if ("POST".equals(method) || "PUT".equals(method)) {
                        Interview interview = mapToInterview(bodyMap);
                        boolean ok = InterviewRepository.saveInterview(interview);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        res.put("interview", interview);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }
                }

                if (subPath.startsWith("interviews/")) {
                    String intId = subPath.substring(11);
                    if (intId.endsWith("/feedback") && ("PUT".equals(method) || "POST".equals(method))) {
                        String realId = intId.substring(0, intId.indexOf("/feedback"));
                        String feedback = JsonUtil.getString(bodyMap, "feedback", "");
                        boolean ok = InterviewRepository.saveFeedback(realId, feedback);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", ok);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }

                    if ("GET".equals(method)) {
                        Interview i = InterviewRepository.getInterviewById(intId);
                        if (i != null) sendJsonResponse(exchange, 200, i);
                        else sendError(exchange, 404, "Interview not found");
                        return;
                    }
                }

                // --- SAVED JOBS ---
                if (subPath.equals("saved")) {
                    if ("GET".equals(method)) {
                        String email = queryParams.get("email");
                        List<Integer> ids = SavedJobRepository.getSavedJobIds(email);
                        sendJsonResponse(exchange, 200, ids);
                        return;
                    } else if ("POST".equals(method) || "PUT".equals(method)) {
                        String email = JsonUtil.getString(bodyMap, "email", "");
                        int jobId = JsonUtil.getInt(bodyMap, "jobId", 0);
                        boolean isSaved = SavedJobRepository.toggleSaveJob(email, jobId);
                        Map<String, Object> res = new HashMap<>();
                        res.put("success", true);
                        res.put("saved", isSaved);
                        sendJsonResponse(exchange, 200, res);
                        return;
                    }
                }

                // --- SEED RESET ---
                if (subPath.equals("reset") && "POST".equals(method)) {
                    DatabaseHelper.initializeDatabase();
                    Map<String, Object> res = new HashMap<>();
                    res.put("success", true);
                    res.put("message", "Database successfully re-seeded from backend!");
                    sendJsonResponse(exchange, 200, res);
                    return;
                }

                // Not matched
                sendError(exchange, 404, "Unknown API endpoint: " + path);

            } catch (Exception e) {
                e.printStackTrace();
                sendError(exchange, 500, "Internal Server Error: " + e.getMessage());
            }
        }

        private void handleLogin(HttpExchange exchange, Map<String, Object> body) throws IOException {
            String email = JsonUtil.getString(body, "email", "").trim();
            String password = JsonUtil.getString(body, "password", "").trim();

            User user = UserRepository.getUserByEmail(email);
            if (user == null) {
                Map<String, Object> res = new HashMap<>();
                res.put("success", false);
                res.put("message", "Account not found for email: " + email);
                sendJsonResponse(exchange, 200, res);
                return;
            }

            if (user.getBlocked()) {
                Map<String, Object> res = new HashMap<>();
                res.put("success", false);
                res.put("message", "This account has been suspended by an administrator.");
                sendJsonResponse(exchange, 200, res);
                return;
            }

            if (!password.equals(user.getPassword())) {
                Map<String, Object> res = new HashMap<>();
                res.put("success", false);
                res.put("message", "Invalid email or password credentials.");
                sendJsonResponse(exchange, 200, res);
                return;
            }

            Map<String, Object> res = new HashMap<>();
            res.put("success", true);
            res.put("user", user);
            sendJsonResponse(exchange, 200, res);
        }

        private void handleRegister(HttpExchange exchange, Map<String, Object> body) throws IOException {
            User user = mapToUser(body);

            try {
                userService.validateUser(user);
            } catch (Exception e) {
                Map<String, Object> res = new HashMap<>();
                res.put("success", false);
                res.put("message", e.getMessage());
                sendJsonResponse(exchange, 200, res);
                return;
            }

            if (UserRepository.userExists(user.getEmail())) {
                Map<String, Object> res = new HashMap<>();
                res.put("success", false);
                res.put("message", "Email address already registered.");
                sendJsonResponse(exchange, 200, res);
                return;
            }

            UserRepository.addUser(user);
            Map<String, Object> res = new HashMap<>();
            res.put("success", true);
            res.put("user", user);
            sendJsonResponse(exchange, 200, res);
        }

        private void handleUpdateProfile(HttpExchange exchange, Map<String, Object> body) throws IOException {
            User user = mapToUser(body);
            boolean ok = UserRepository.updateUser(user);
            Map<String, Object> res = new HashMap<>();
            res.put("success", ok);
            res.put("user", user);
            sendJsonResponse(exchange, 200, res);
        }
    }

    // ----------------------------------------------------
    // STATIC FILE HANDLER
    // ----------------------------------------------------
    private class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);

            String rawPath = exchange.getRequestURI().getPath();
            if (rawPath == null || rawPath.isEmpty() || rawPath.equals("/")) {
                rawPath = "/index.html";
            }

            // Clean path
            String pathStr = URLDecoder.decode(rawPath, StandardCharsets.UTF_8);
            if (pathStr.startsWith("/")) pathStr = pathStr.substring(1);

            Path filePath = webRoot.resolve(pathStr).normalize();

            // Prevent directory traversal
            if (!filePath.startsWith(webRoot) || !Files.exists(filePath) || Files.isDirectory(filePath)) {
                String error = "404 Not Found: " + rawPath;
                byte[] bytes = error.getBytes(StandardCharsets.UTF_8);
                exchange.sendResponseHeaders(404, bytes.length);
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(bytes);
                }
                exchange.close();
                return;
            }

            String mimeType = getMimeType(filePath.toString());
            exchange.getResponseHeaders().set("Content-Type", mimeType);

            byte[] fileBytes = Files.readAllBytes(filePath);
            if ("HEAD".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                exchange.close();
                return;
            }
            exchange.sendResponseHeaders(200, fileBytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(fileBytes);
            }
            exchange.close();
        }
    }

    // ----------------------------------------------------
    // HELPER MAPPERS & UTILITIES
    // ----------------------------------------------------

    private static void addCorsHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
    }

    private static String readRequestBody(HttpExchange exchange) throws IOException {
        try (InputStream is = exchange.getRequestBody();
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int read;
            while ((read = is.read(buf)) != -1) {
                bos.write(buf, 0, read);
            }
            return bos.toString(StandardCharsets.UTF_8);
        }
    }

    private static void sendJsonResponse(HttpExchange exchange, int statusCode, Object data) throws IOException {
        String json = JsonUtil.toJson(data);
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        exchange.sendResponseHeaders(statusCode, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
        exchange.close();
    }

    private static void sendError(HttpExchange exchange, int statusCode, String message) throws IOException {
        Map<String, Object> err = new HashMap<>();
        err.put("error", true);
        err.put("message", message);
        sendJsonResponse(exchange, statusCode, err);
    }

    private static Map<String, String> parseQueryParams(String query) {
        Map<String, String> map = new HashMap<>();
        if (query == null || query.isEmpty()) return map;
        String[] pairs = query.split("&");
        for (String pair : pairs) {
            int idx = pair.indexOf("=");
            if (idx > 0) {
                String key = URLDecoder.decode(pair.substring(0, idx), StandardCharsets.UTF_8);
                String val = URLDecoder.decode(pair.substring(idx + 1), StandardCharsets.UTF_8);
                map.put(key, val);
            }
        }
        return map;
    }

    private static String getMimeType(String path) {
        if (path.endsWith(".html") || path.endsWith(".htm")) return "text/html; charset=UTF-8";
        if (path.endsWith(".css")) return "text/css; charset=UTF-8";
        if (path.endsWith(".js")) return "application/javascript; charset=UTF-8";
        if (path.endsWith(".json")) return "application/json; charset=UTF-8";
        if (path.endsWith(".png")) return "image/png";
        if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
        if (path.endsWith(".svg")) return "image/svg+xml";
        if (path.endsWith(".ico")) return "image/x-icon";
        if (path.endsWith(".pdf")) return "application/pdf";
        return "application/octet-stream";
    }

    private static User mapToUser(Map<String, Object> m) {
        User u = new User();
        u.setEmail(JsonUtil.getString(m, "email", ""));
        String name = JsonUtil.getString(m, "name", "");
        if (name.isEmpty()) name = JsonUtil.getString(m, "username", "");
        u.setUsername(name);
        u.setPassword(JsonUtil.getString(m, "password", ""));
        u.setRole(JsonUtil.getString(m, "role", "student"));
        u.setCompanyId(JsonUtil.getString(m, "companyId", ""));
        u.setPhone(JsonUtil.getString(m, "phone", ""));
        u.setDob(JsonUtil.getString(m, "dob", ""));
        u.setAge(JsonUtil.getInt(m, "age", 0));
        u.setGender(JsonUtil.getString(m, "gender", ""));
        u.setCity(JsonUtil.getString(m, "city", ""));
        u.setState(JsonUtil.getString(m, "state", ""));
        u.setAddress(JsonUtil.getString(m, "address", ""));
        u.setTitle(JsonUtil.getString(m, "title", ""));
        u.setBio(JsonUtil.getString(m, "bio", ""));
        u.setTechnicalSkills(JsonUtil.getString(m, "technicalSkills", ""));
        u.setSoftSkills(JsonUtil.getString(m, "softSkills", ""));
        u.setResume(JsonUtil.getString(m, "resume", ""));
        u.setAvatar(JsonUtil.getString(m, "avatar", ""));
        u.setBlocked(JsonUtil.getBoolean(m, "blocked", false));

        Map<String, Object> eduMap = JsonUtil.getMap(m, "education");
        Education edu = new Education(
                JsonUtil.getString(eduMap, "highestQualification", ""),
                JsonUtil.getString(eduMap, "degree", ""),
                JsonUtil.getString(eduMap, "specialization", ""),
                JsonUtil.getString(eduMap, "college", ""),
                JsonUtil.getString(eduMap, "graduationYear", ""),
                JsonUtil.getString(eduMap, "gpa", "")
        );
        u.setEducation(edu);

        Map<String, Object> expMap = JsonUtil.getMap(m, "experience");
        Experience exp = new Experience(
                JsonUtil.getBoolean(expMap, "isFresher", true),
                JsonUtil.getString(expMap, "company", ""),
                JsonUtil.getString(expMap, "role", ""),
                JsonUtil.getString(expMap, "years", ""),
                JsonUtil.getString(expMap, "description", "")
        );
        u.setExperience(exp);

        return u;
    }

    private static Company mapToCompany(Map<String, Object> m) {
        return new Company(
                JsonUtil.getString(m, "id", ""),
                JsonUtil.getString(m, "name", ""),
                JsonUtil.getString(m, "logo", ""),
                JsonUtil.getString(m, "industry", ""),
                JsonUtil.getString(m, "size", ""),
                JsonUtil.getString(m, "location", ""),
                JsonUtil.getString(m, "website", ""),
                JsonUtil.getString(m, "description", "")
        );
    }

    private static Job mapToJob(Map<String, Object> m) {
        return new Job(
                JsonUtil.getInt(m, "id", 0),
                JsonUtil.getString(m, "title", ""),
                JsonUtil.getString(m, "companyId", ""),
                JsonUtil.getString(m, "companyName", ""),
                JsonUtil.getString(m, "location", ""),
                JsonUtil.getString(m, "salary", ""),
                JsonUtil.getString(m, "experience", ""),
                JsonUtil.getString(m, "type", ""),
                JsonUtil.getString(m, "postedDate", ""),
                JsonUtil.getString(m, "description", ""),
                JsonUtil.getString(m, "requirements", ""),
                JsonUtil.getString(m, "responsibilities", ""),
                JsonUtil.getString(m, "preferredQualifications", ""),
                JsonUtil.getString(m, "preferredSkills", ""),
                JsonUtil.getString(m, "aboutCompany", ""),
                JsonUtil.getString(m, "deadline", ""),
                JsonUtil.getBoolean(m, "active", true)
        );
    }

    private static Application mapToApplication(Map<String, Object> m) {
        Map<String, Object> eduMap = JsonUtil.getMap(m, "education");
        Education edu = new Education(
                JsonUtil.getString(eduMap, "highestQualification", ""),
                JsonUtil.getString(eduMap, "degree", ""),
                JsonUtil.getString(eduMap, "specialization", ""),
                JsonUtil.getString(eduMap, "college", ""),
                JsonUtil.getString(eduMap, "graduationYear", ""),
                JsonUtil.getString(eduMap, "gpa", "")
        );

        Map<String, Object> expMap = JsonUtil.getMap(m, "experience");
        Experience exp = new Experience(
                JsonUtil.getBoolean(expMap, "isFresher", true),
                JsonUtil.getString(expMap, "company", ""),
                JsonUtil.getString(expMap, "role", ""),
                JsonUtil.getString(expMap, "years", ""),
                JsonUtil.getString(expMap, "description", "")
        );

        return new Application(
                JsonUtil.getString(m, "id", ""),
                JsonUtil.getInt(m, "jobId", 0),
                JsonUtil.getString(m, "companyId", ""),
                JsonUtil.getString(m, "studentEmail", ""),
                JsonUtil.getString(m, "studentName", ""),
                JsonUtil.getInt(m, "studentAge", 0),
                JsonUtil.getString(m, "studentPhone", ""),
                JsonUtil.getString(m, "studentCity", ""),
                JsonUtil.getString(m, "status", "Applied"),
                JsonUtil.getString(m, "appliedDate", ""),
                JsonUtil.getString(m, "resumeName", ""),
                JsonUtil.getString(m, "coverLetter", ""),
                edu,
                JsonUtil.getString(m, "technicalSkills", ""),
                JsonUtil.getString(m, "softSkills", ""),
                exp
        );
    }

    private static Interview mapToInterview(Map<String, Object> m) {
        return new Interview(
                JsonUtil.getString(m, "id", ""),
                JsonUtil.getString(m, "appId", ""),
                JsonUtil.getInt(m, "jobId", 0),
                JsonUtil.getString(m, "companyId", ""),
                JsonUtil.getString(m, "companyName", ""),
                JsonUtil.getString(m, "jobTitle", ""),
                JsonUtil.getString(m, "studentEmail", ""),
                JsonUtil.getString(m, "studentName", ""),
                JsonUtil.getString(m, "roundTitle", ""),
                JsonUtil.getString(m, "date", ""),
                JsonUtil.getString(m, "time", ""),
                JsonUtil.getString(m, "duration", ""),
                JsonUtil.getString(m, "interviewerName", ""),
                JsonUtil.getString(m, "interviewerEmail", ""),
                JsonUtil.getString(m, "meetingLink", ""),
                JsonUtil.getString(m, "notes", ""),
                JsonUtil.getString(m, "status", "Scheduled"),
                JsonUtil.getString(m, "feedback", ""),
                JsonUtil.getString(m, "createdAt", "")
        );
    }

    // CLI Entry Point for running the server directly
    public static void main(String[] args) {
        int port = DEFAULT_PORT;
        if (args.length > 0) {
            try {
                port = Integer.parseInt(args[0]);
            } catch (NumberFormatException ignored) {}
        }
        try {
            JobConnectServer server = new JobConnectServer(port);
            server.start();
        } catch (IOException e) {
            System.err.println("[JobConnectServer] Failed to bind to port " + port + ": " + e.getMessage());
            // Retry on port 8081
            try {
                System.out.println("[JobConnectServer] Retrying on port 8081...");
                JobConnectServer server = new JobConnectServer(8081);
                server.start();
            } catch (IOException ex) {
                System.err.println("[JobConnectServer] Failed to start server: " + ex.getMessage());
            }
        }
    }
}
