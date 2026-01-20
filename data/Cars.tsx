const CARS_DATA = [
  {
    id: "1",
    model: "BMW 320d",
    year: 2020,
    mileage: 45150,
    fuel: "Benzin",
    transmission: "Aut",
    price: 25800,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400",
  },
  {
    id: "2",
    model: "Mercedes-Benz C200",
    year: 2021,
    mileage: 32000,
    fuel: "Diesel",
    transmission: "Aut",
    price: 32900,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400",
  },
  {
    id: "3",
    model: "Audi A4",
    year: 2019,
    mileage: 58000,
    fuel: "Benzin",
    transmission: "Man",
    price: 24500,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
  },
  {
    id: "4",
    model: "VW Golf GTI",
    year: 2022,
    mileage: 15000,
    fuel: "Benzin",
    transmission: "Aut",
    price: 28900,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
  },
  {
    id: "5",
    model: "Porsche 911",
    year: 2020,
    mileage: 28000,
    fuel: "Benzin",
    transmission: "Aut",
    price: 89500,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400",
  },
  {
    id: "6",
    model: "Tesla Model 3",
    year: 2023,
    mileage: 12000,
    fuel: "Elektro",
    transmission: "Aut",
    price: 42900,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400",
  },
  {
    id: "7",
    model: "BMW X5",
    year: 2021,
    mileage: 38000,
    fuel: "Diesel",
    transmission: "Aut",
    price: 54900,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",
  },
  {
    id: "8",
    model: "Audi Q7",
    year: 2020,
    mileage: 42000,
    fuel: "Diesel",
    transmission: "Aut",
    price: 48900,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
  },
  {
    id: "9",
    model: "Mercedes E-Klasse",
    year: 2022,
    mileage: 22000,
    fuel: "Diesel",
    transmission: "Aut",
    price: 42900,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400",
  },
  {
    id: "10",
    model: "Ford Mustang",
    year: 2021,
    mileage: 25000,
    fuel: "Benzin",
    transmission: "Man",
    price: 38900,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400",
  },
];

export default CARS_DATA;

export type Car = {
  id: string;
  model: string;
  year: number;
  mileage: number;
  fuel: string;
  transmission: string;
  price: number;
  image: string;
};

export type Cars = Car[];
