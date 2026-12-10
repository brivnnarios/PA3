using Microsoft.EntityFrameworkCore;
using UserrApplication.Server.Models;
namespace UserrApplication.Server.Data
{
    public class AppDBContext: DbContext
    {
        public AppDBContext(
            DbContextOptions<AppDBContext> options)
            : base(options)
        { }

        public DbSet<Userr> Userrs { get; set; }
    }
}
