using System.ComponentModel.DataAnnotations;

namespace UserrApplication.Server.Models
{
    public class Userr
    {
        public int Id { get; set;  }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = "";

        [Required]
        [EmailAddress]
        [MaxLength(255)]
        public string Email { get; set; } = "";

        [Required]
        [RegularExpression(@"^[0-9]{10}$")]
        public string Phone { get; set; } = "";

        [Required]
        [MaxLength(255)]
        public string Address { get; set; } = "";

        [Required]
        [MinLength(6)]
        [MaxLength(255)]
        public string Password { get; set; } = "";

    }
}
