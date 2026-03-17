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
    // tags: string[];          
    // phone?: string;
    address?: Address | null;
    permissions: string[] | null;
    role: UserRole;
    gender: Gender;
    petNames?: string[] | null;
    labels: string[];
    metadata?: Record<string, string> | null;
};

export function createUser(): UserCreateModel {
  return {
    id: 1,
    name: "Ivan",
    isActive: true,
    createdAt: new Date(),
    // tags: ["new"],
    permissions: ["read"],
    role: "user",
    gender: "male",
    petNames: ['Rex'],
    labels: ['new'],
    metadata: null,
  };
}

export function createUserWithAddress(): UserCreateModel {
  return {
    id: 2,
    name: "Olena",
    isActive: true,
    createdAt: "2023-10-27",
    // tags: ["admin"],
    permissions: ["read", "edit", "delete"],
    role: "admin",
    gender: "female",
    address: {
      city: "Ternopil",
      street: "Bandery"
    },
    labels: ['admin'],
  };
}

export function createUserOptionalNull(): UserCreateModel {
  return {
    id: 3,
    name: "Anna",
    isActive: false,
    createdAt: new Date(),
    // tags: ["inactive"],
    role: "manager",
    gender: "unspecified",
    address: null,
    permissions: null,
    petNames: null,
    labels: ['inactive']
  };
}

export function createInvalidUser_negativeId(): UserCreateModel {
  return {
    id: -5,     
    name: "Vlad",      
    isActive: true,
    createdAt: "20/12/2020",
    // tags: ["negative"],
    role: "user",
    gender: "male", 
    permissions: null,
    labels: ['negative']
  };
}

// Завдання 2 - spread

const baseUser = createUser();

const userA: UserCreateModel = {
  ...baseUser,
  petNames: [...(baseUser.petNames ?? []), 'Markisa', 'Miya']
};

const userB: UserCreateModel = {
  ...baseUser,
  labels: [...baseUser.labels, 'new-label']
};

const userC: UserCreateModel = {
  ...baseUser,
  metadata: {
    ...(baseUser.metadata ?? {}),
    source: 'api',
    campaign: 'winter-2026'
  }
};


console.log("Basic user:", createUser());
console.log("User with address:", createUserWithAddress());
console.log("User with optional null:", createUserOptionalNull());
console.log("Invalid user:", createInvalidUser_negativeId());

console.log("User A (Added petNames):", userA);
console.log("User B (Added labels):", userB);
console.log("User C (Updated metadata):", userC);
console.log("Original petNames:", baseUser.petNames);