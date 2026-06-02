from locust import HttpUser, task, between

class EUSUser(HttpUser):

    wait_time = between(1, 3)

    @task
    def home(self):
        self.client.get("/")

    @task
    def login(self):
        self.client.post(
            "/login",
            json={
                "cedula":"8605964",
                "password":"123456"
            }
        )