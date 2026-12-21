const pkg = require('../lib/prisma.js')
const { prisma } = pkg;

async function main(){
  // Create a new user with a post
  const user = await prisma.user.create({
    data:{
      name: "Jessie",
      email: "jessie@prisma.io",
      password:'1111111111',
      MainFolder:{
        create:{
          name: 'jessie'
        }
      }
    },
    include:{
      MainFolder: true,
    }
  })

  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany();
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });