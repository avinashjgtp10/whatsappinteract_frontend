const approve = {
  value(data, rules) {
    let errors = {}

    // EMAIL
    if (rules.email?.required && !data.email) {
      errors.email = ["Email is required"]
    } else if (
      rules.email?.email &&
      !/^\S+@\S+\.\S+$/.test(data.email)
    ) {
      errors.email = ["Invalid email address"]
    }

    // PASSWORD
    if (rules.password?.required && !data.password) {
      errors.password = ["Password is required"]
    } else if (
      rules.password?.min &&
      data.password.length < rules.password.min
    ) {
      errors.password = [
        `Password must be at least ${rules.password.min} characters`,
      ]
    }

    return {
      approved: Object.keys(errors).length === 0,
      errors,
    }
  },
}

export default approve
