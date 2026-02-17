import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const categories = {
  FASHION: ['MENS_CLOTHING', 'WOMENS_CLOTHING', 'SHOES', 'BAGS', 'ACCESSORIES', 'JEWELRY', 'WATCHES'],
  ELECTRONICS: ['MOBILE_PHONES', 'LAPTOPS', 'TABLETS', 'CAMERAS', 'AUDIO', 'WEARABLES', 'GAMING_CONSOLES'],
  HOME_LIVING: ['FURNITURE', 'KITCHENWARE', 'HOME_DECOR', 'LIGHTING', 'BEDDING', 'STORAGE'],
  COLLECTIBLES_ART: ['ANTIQUES', 'COINS_STAMPS', 'MEMORABILIA', 'PAINTINGS', 'SCULPTURES', 'VINTAGE_TOYS'],
  SPORTS_OUTDOORS: ['FITNESS', 'BICYCLES', 'CAMPING', 'FISHING', 'TEAM_SPORTS', 'WATER_SPORTS'],
  AUTOMOTIVE: ['CARS', 'MOTORCYCLES', 'CAR_PARTS', 'TIRES_WHEELS', 'TOOLS_EQUIPMENT'],
  BOOKS_MOVIES_MUSIC: ['BOOKS', 'VINYL', 'CDS', 'DVDS', 'MUSICAL_INSTRUMENTS'],
  TOYS_GAMES: ['ACTION_FIGURES', 'BOARD_GAMES', 'PUZZLES', 'DOLLS', 'EDUCATIONAL_TOYS', 'VIDEO_GAMES'],
  BEAUTY_HEALTH: ['SKINCARE', 'MAKEUP', 'HAIRCARE', 'FRAGRANCES', 'PERSONAL_CARE', 'MEDICAL_DEVICES'],
  PET_SUPPLIES: ['DOG_SUPPLIES', 'CAT_SUPPLIES', 'FISH_AQUARIUM', 'BIRD_SUPPLIES', 'SMALL_PET_SUPPLIES'],
  INDUSTRIAL_BUSINESS: ['INDUSTRIAL_TOOLS', 'HEAVY_MACHINERY', 'OFFICE_EQUIPMENT', 'SAFETY_GEAR', 'RAW_MATERIALS'],
};

async function main() {
  console.log('Seeding users and items...');

  const hashedPassword = await bcrypt.hash('password', 10);
  const users = [];

  for (let i = 0; i < 10; i++) {
    const user = await prisma.user.create({
      data: {
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: hashedPassword,
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        phonenumber: faker.phone.number('+30 69########'),
        geolocation: `${faker.location.latitude()},${faker.location.longitude()}`,
        address: faker.location.streetAddress(),
        afm: faker.string.numeric(9),
        role: 'USER',
        isApproved: true,
        approvedAt: new Date(),
        approvedBy: 1,
      },
    });
    users.push(user);
  }

  for (let i = 0; i < 20; i++) {
    const categoryKeys = Object.keys(categories);
    const category = faker.helpers.arrayElement(categoryKeys);
    const subcategory = faker.helpers.arrayElement(categories[category]);
    const firstBid = faker.number.float({ min: 10, max: 100, precision: 0.01 });

    await prisma.item.create({
      data: {
        name: faker.commerce.productName(),
        category,
        subcategory,
        firstBid,
        currently: firstBid,
        buyPrice: faker.number.float({ min: 100, max: 500, precision: 0.01 }),
        location: faker.location.city(),
        country: faker.location.country(),
        start: faker.date.past(),
        end: faker.date.future(),
        description: faker.commerce.productDescription(),
        sellerId: faker.helpers.arrayElement(users).id,
      },
    });
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
