export const evidence = {
  "task-api": {
    "file": "Models.cs",
    "a": 22,
    "b": 32,
    "code": "    public static List<string> Validate(TaskItem t)\n    {\n        var errors = new List<string>();\n        if (string.IsNullOrWhiteSpace(t.Title))\n            errors.Add(\"Title is required.\");\n        else if (t.Title.Length > 100)\n            errors.Add(\"Title must be 100 characters or less.\");\n        if (!Allowed.Contains((t.Priority ?? \"\").ToLower()))\n            errors.Add(\"Priority must be low, medium or high.\");\n        return errors;\n    }",
    "sha": "a47f2b4593263b025c44e3b9f29b9973ee16d19b",
    "commit": "46026bc0ce8f417eb19b1c812af74168aa4f5392",
    "result": "All 7 xUnit tests passed with dotnet test TaskApi.Tests/TaskApi.Tests.csproj. These cover validation in isolation."
  },
  "store-ratings": {
    "file": "backend/src/ratings/ratings.service.ts",
    "a": 40,
    "b": 58,
    "code": "  async getAverage(storeId: number) {\n    const ratings =\n      await this.ratingRepo.find({\n        where: { storeId },\n      });\n\n    const avg =\n      ratings.length > 0\n        ? ratings.reduce(\n            (sum, r) => sum + r.rating,\n            0,\n          ) / ratings.length\n        : 0;\n\n    return {\n      storeId,\n      averageRating: avg,\n    };\n  }",
    "sha": "b4069d66578e84f6359581232007d7cee2a25314",
    "commit": "b4069d66578e84f6359581232007d7cee2a25314",
    "result": "Six in-memory service checks passed. Creation accepted 1 and 5 and rejected 0 and 6. Scores of 1 and 5 averaged 3 despite another store’s rating. An empty store returned 0. MySQL was outside this check."
  },
  "aws": {
    "file": "application/backend/src/routes/health.js",
    "a": 28,
    "b": 39,
    "code": "  router.get(\"/ready\", async (req, res) => {\n    if (!db) {\n      return res.status(503).json({ status: \"not ready\", db: \"disconnected\" });\n    }\n\n    try {\n      await db.query(\"SELECT 1\");\n      return res.json({ status: \"ready\", db: \"connected\" });\n    } catch {\n      return res.status(503).json({ status: \"not ready\", db: \"disconnected\" });\n    }\n  });",
    "sha": "3c9ac6e53608d3067ba9ebd1a877f690bbc61820",
    "commit": "13a46cae9f5a0d03e1a1170a93e3b07303713e58",
    "result": "The backend passed 16 test cases plus a helper module under node --test. With a simulated outage, health returned 200 and readiness returned 503. The tests used database doubles."
  },
  "kubernetes": {
    "file": "k8s/deployment.yaml",
    "a": 56,
    "b": 71,
    "code": "          livenessProbe:\n            httpGet:\n              path: /health\n              port: http\n            initialDelaySeconds: 10\n            periodSeconds: 15\n            timeoutSeconds: 3\n            failureThreshold: 3\n          readinessProbe:\n            httpGet:\n              path: /ready\n              port: http\n            initialDelaySeconds: 5\n            periodSeconds: 5\n            timeoutSeconds: 3\n            failureThreshold: 3",
    "sha": "cb11a94ec4e144c81aec0194f2f3493ee224dcf8",
    "commit": "cb11a94ec4e144c81aec0194f2f3493ee224dcf8",
    "result": "Local HTTP checks returned 200 for /health, /ready and /api/message, and 404 for /missing. Cluster routing remains untested."
  },
  "terraform": {
    "file": "terraform/ec2.tf",
    "a": 31,
    "b": 40,
    "code": "resource \"aws_instance\" \"web\" {\n  count = var.instance_count\n\n  ami                         = data.aws_ami.ubuntu.id\n  instance_type               = var.instance_type\n  key_name                    = var.key_name\n  subnet_id                   = aws_subnet.public.id\n  vpc_security_group_ids      = [aws_security_group.web.id]\n  iam_instance_profile        = aws_iam_instance_profile.ec2.name\n  associate_public_ip_address = true",
    "sha": "c7d682eb249f36c96fb1e85f9b29bafeb96bf96d",
    "commit": "c7d682eb249f36c96fb1e85f9b29bafeb96bf96d",
    "result": "node app/server.js --selftest returned SELFTEST PASS for the local health endpoint. No AWS resources were provisioned for this check."
  },
  "jenkins": {
    "file": "Jenkinsfile",
    "a": 132,
    "b": 137,
    "code": "        stage('Health Check') {\n            steps {\n                sh 'curl -sf ${HEALTH_URL} | tee health-output.json'\n                sh 'grep -q \"\\\"status\\\":\\\"ok\\\"\" health-output.json && echo \"HEALTHY: status=ok\" || (echo \"UNHEALTHY\" && exit 1)'\n                echo \"App is live at ${HEALTH_URL}\"\n            }",
    "sha": "c55f653a7153a7baa68267fae3f6a76712b696ff",
    "commit": "c55f653a7153a7baa68267fae3f6a76712b696ff",
    "result": "All 4 local checks passed with node --test app/test/test.js, covering health, homepage, API message and a missing route. The Jenkins pipeline was not run."
  },
  "mern": {
    "file": "autoscaling.tf",
    "a": 5,
    "b": 18,
    "code": "  desired_capacity = 4\n\n  min_size = 2\n\n  max_size = 6\n\n  vpc_zone_identifier = [\n    aws_subnet.public1.id,\n    aws_subnet.public2.id\n  ]\n\n  target_group_arns = [\n    aws_lb_target_group.app_tg.arn\n  ]",
    "sha": "f8793ea60c4baada483014fb0aaeefb4614e92d9",
    "commit": "f8793ea60c4baada483014fb0aaeefb4614e92d9",
    "result": "Static review confirmed that desired capacity 4 falls within 2–6 and both resources reference app_tg. The checkout lacks the aws_launch_template.app_lt definition, blocking deployment."
  },
  "compose": {
    "file": "docker-compose.yml",
    "a": 23,
    "b": 34,
    "code": "    depends_on:\n      db:\n        condition: service_healthy\n    networks:\n      - appnet\n    restart: unless-stopped\n    healthcheck:\n      test: [\"CMD\", \"wget\", \"-q\", \"-O\", \"-\", \"http://127.0.0.1:3000/health\"]\n      interval: 10s\n      timeout: 3s\n      retries: 3\n      start_period: 10s",
    "sha": "df7fde9f96e19e3f1cec8c5e29853febffe1df14",
    "commit": "df7fde9f96e19e3f1cec8c5e29853febffe1df14",
    "result": "With .env.example copied to .env, docker compose config --format json resolved all three services, both service_healthy dependencies and pgdata. Container startup remains untested."
  }
}
