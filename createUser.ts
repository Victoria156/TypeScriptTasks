export type UserRole = 'admin' | 'user' | 'manager';

export type Gender = 'male' | 'female' | 'unspecified';

export type Address = {
  city: string;
  street: string;
};

export type UserCreateModel = {
    id: number;
    name: string;
    isActive: boolean;
    createdAt: Date | string; 
    tags: string[];          
    phone?: string;
    address?: Address | null;
    permissions: string[] | null;
    role: UserRole;
    gender: Gender;
};

export function createUser(): UserCreateModel {
  return {
    id: 1,
    name: "Ivan",
    isActive: true,
    createdAt: new Date(),
    tags: ["new"],
    permissions: ["read"],
    role: "user",
    gender: "male"
  };
}

export function createUserWithAddress(): UserCreateModel {
  return {
    id: 2,
    name: "Olena",
    isActive: true,
    createdAt: "2023-10-27",
    tags: ["admin"],
    permissions: ["read", "edit", "delete"],
    role: "admin",
    gender: "female",
    address: {
      city: "Ternopil",
      street: "Bandery"
    },
  };
}

export function createUserOptionalNull(): UserCreateModel {
  return {
    id: 3,
    name: "Anna",
    isActive: false,
    createdAt: new Date(),
    tags: ["inactive"],
    role: "manager",
    gender: "unspecified",
    address: null,
    permissions: null 
  };
}

export function createInvalidUser_negativeId(): UserCreateModel {
  return {
    id: -5,     
    name: "Vlad",      
    isActive: true,
    createdAt: "20/12/2020",
    tags: ["negative"],
    role: "user",
    gender: "male", 
    permissions: null
  };
}




console.log("Basic user:", createUser());
console.log("User with address:", createUserWithAddress());
console.log("User with optional null:", createUserOptionalNull());
console.log("Invalid user:", createInvalidUser_negativeId());