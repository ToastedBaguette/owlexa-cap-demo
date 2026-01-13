class conversationService {
  async askQuestion(question: string) {
    try {
      return await fetch(process.env.NEXT_PUBLIC_API_HOST!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          query: question,
          agent_id: process.env.NEXT_PUBLIC_DEFAULT_AGENT,
        }),
      });
    } catch (error) {
      console.log(error);
    }
  }

  async getToken() {
    const body: { [key: string]: string } = {
      client_id: "kcenter",
      grant_type: "password",
      client_secret: "vtjkfOn2xvEzKxeXuFCxQZwRyWndwFdW",
      scope: "openid",
      username: "dev",
      password: "kcenter123456",
    };

    const formBody = Object.keys(body)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(body[key]),
      )
      .join("&");

    try {
      return await fetch(process.env.NEXT_PUBLIC_AUTH_SERVICE!, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      });
    } catch (error) {
      console.log(error);
    }
  }

  async sendEmail(content: string) {
    const body = {
      input: {
        receivers: process.env.NEXT_PUBLIC_EMAIL_RECEIVER,
        body: content,
        body_count: 1,
      },
      workflow_id: "app-Af7Nb8kxQVL1NugjYTlKGpYQ",
    };

    try {
      return await fetch(process.env.NEXT_PUBLIC_SEND_EMAIL_SERVICE!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(body),
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export default new conversationService();
