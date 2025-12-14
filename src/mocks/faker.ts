import { base, en, en_GB, Faker } from "@faker-js/faker";

// Create a custom faker instance with a known seed and ref date
const faker = new Faker({ locale: [en_GB, en, base] });

faker.seed(42);
faker.setDefaultRefDate(new Date("2025-12-04"));

export { faker };
