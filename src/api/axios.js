const api = {
  post: async (url, data) => {
    if (url === "/login") {
      return {
        data: {
          token: "fake-token-123",
          user: {
            name: "Shivani",
            email: data.email,
          },
        },
      }
    }
  },
}

export default api
