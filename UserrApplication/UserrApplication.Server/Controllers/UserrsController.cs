using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using UserrApplication.Server.Data;
using UserrApplication.Server.Models;

namespace UserrApplication.Server.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UsersController : ControllerBase
    {
        private readonly AppDBContext db;

        private PasswordHasher<Userr> hasher =
            new PasswordHasher<Userr>();

        public UsersController(AppDBContext context)
        {
            db = context;
        }

        // Create a profile
        [HttpPost("signup")]
        public IActionResult SignUp(Userr userr)
        {
            // Check user information
            if (!ModelState.IsValid)
            {
                return BadRequest("Invalid information");
            }

            userr.Email = userr.Email.Trim().ToLowerInvariant();

            // Check if email already exists
            var existingUserr = db.Userrs.FirstOrDefault(
                u => u.Email == userr.Email);

            if (existingUserr != null)
            {
                return BadRequest("Email already exists");
            }

            // Hash password
            userr.Password = hasher.HashPassword(
                userr, userr.Password);

            // Let database create the ID
            userr.Id = 0;

            // Save user
            db.Userrs.Add(userr);

            try
            {
                db.SaveChanges();
            }
            catch (DbUpdateException)
            {
                return BadRequest("Could not create profile");
            }

            return Ok("Profile created");
        }

        // Login
        [HttpPost("login")]
        public IActionResult Login(LoginRequest request)
        {
            // Check login information
            if (!ModelState.IsValid)
            {
                return BadRequest("Invalid information");
            }

            string email = request.Email.Trim().ToLowerInvariant();

            // Find user in database
            var userr = db.Userrs.FirstOrDefault(
                u => u.Email == email);

            if (userr == null)
            {
                return Unauthorized("Invalid email or password");
            }

            // Check password
            var result = hasher.VerifyHashedPassword(
                userr, userr.Password, request.Password);

            if (result == PasswordVerificationResult.Failed)
            {
                return Unauthorized("Invalid email or password");
            }

            return Ok("Login successful");
        }
    }

    // Information needed for login
    public class LoginRequest
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = "";

        [Required]
        [MinLength(6)]
        [MaxLength(255)]
        public string Password { get; set; } = "";
    }
}