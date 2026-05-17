
async function main() {
  console.log('Seeding complete (no initial data configured yet).');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
