import $ from "jquery";

function SignUp() {

    async function createProfile(e) {

        e.preventDefault();

        // Get values from form
        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let address = $("#address").val().trim();
        let password = $("#password").val();

        // Check for empty fields
        if (name == "" || email == "" || phone == "" ||
            address == "" || password.trim() == "") {

            alert("Please fill in all fields");
            return;
        }

        // Check email
        if (!email.includes("@") || !email.includes(".")) {
            alert("Invalid email");
            return;
        }

        // Check phone number
        if (phone.length != 10 || !/^[0-9]+$/.test(phone)) {
            alert("Enter a 10 digit phone number");
            return;
        }

        // Check password
        if (password.length < 6) {
            alert("Password is too short");
            return;
        }

        // Store user information
        let userr = {
            name: name,
            email: email,
            phone: phone,
            address: address,
            password: password
        };

        // Send information to server
        try {
            let response = await fetch("/api/users/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userr)
            });

            if (response.ok) {
                alert("Profile created");
                window.location.href = "/signin";
            }
            else {
                alert("Could not create profile. Check your information.");
            }
        }
        catch {
            alert("Could not connect to server");
        }
    }

    return (
        <div>
            <h1>Sign Up</h1>

            <form onSubmit={createProfile} noValidate>

                Name: <br />
                <input id="name" type="text" maxLength={100} />
                <br /><br />

                Email: <br />
                <input id="email" type="email" maxLength={255} />
                <br /><br />

                Phone: <br />
                <input id="phone" type="tel" maxLength={10} />
                <br /><br />

                Address: <br />
                <input id="address" type="text" maxLength={255} />
                <br /><br />

                Password: <br />
                <input id="password" type="password" maxLength={255} />
                <br /><br />

                <button type="submit">Create Profile</button>

            </form>

            <br />

            <a href="/">Back to Home</a>
        </div>
    );
}

export default SignUp;