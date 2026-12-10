import $ from "jquery";

function SignIn() {

    async function login(e) {

        e.preventDefault();

        // Get email and password
        let email = $("#email").val().trim();
        let password = $("#password").val();

        // Check for empty fields
        if (email == "" || password.trim() == "") {
            alert("Please fill in all fields");
            return;
        }

        // Check email
        if (!email.includes("@") || !email.includes(".")) {
            alert("Invalid email");
            return;
        }

        // Check password
        if (password.length < 6) {
            alert("Password is too short");
            return;
        }

        // Store login information
        let user = {
            email: email,
            password: password
        };

        // Send information to server
        try {
            let response = await fetch("/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            });

            if (response.ok) {
                alert("Login successful");
            }
            else {
                alert("Invalid email or password");
            }
        }
        catch {
            alert("Could not connect to server");
        }
    }

    return (
        <div>
            <h1>Sign In</h1>

            <form onSubmit={login} noValidate>

                Email: <br />
                <input id="email" type="email" maxLength={255} />
                <br /><br />

                Password: <br />
                <input id="password" type="password" maxLength={255} />
                <br /><br />

                <button type="submit">Login</button>

            </form>

            <br />

            <a href="/">Back to Home</a>
        </div>
    );
}

export default SignIn;