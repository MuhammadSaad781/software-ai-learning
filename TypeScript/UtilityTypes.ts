
// ============================================
// TYPESCRIPT UTILITY TYPES
// ============================================
// Utility types help us transform existing types
// instead of writing new interfaces from scratch.

// Base interface
interface Developer {
    name: string;
    email: string;
    password: string;
    age: number;
    experience: number;
}

// ============================================
// 1. PARTIAL<T>
// ============================================
// Makes all properties optional.
// Useful when updating only some properties.

type PartialDeveloper = Partial<Developer>;

const partialDeveloper: PartialDeveloper = {
    name: "Saad",
    experience: 4
};

// Valid: all properties are optional.


// ============================================
// 2. REQUIRED<T>
// ============================================
// Makes all properties required.
// Even originally optional properties become mandatory.

interface Product {
    name?: string;
    price?: number;
}

type RequiredProduct = Required<Product>;

const requiredProduct: RequiredProduct = {
    name: "MacBook",
    price: 1500
};

// Both properties are required.


// ============================================
// 3. READONLY<T>
// ============================================
// Prevents properties from being reassigned.
// This is a compile-time restriction.
// It does not automatically freeze the object at runtime.

type ReadonlyDeveloper = Readonly<Developer>;

const developer: ReadonlyDeveloper = {
    name: "Saad",
    email: "saad@example.com",
    password: "example-password",
    age: 27,
    experience: 4
};

// developer.name = "Ali"; // TypeScript error


// ============================================
// 4. PICK<T, K>
// ============================================
// Selects specific properties from an existing type.
// Useful when exposing only selected data.

type PublicDeveloper = Pick<
    Developer,
    "name" | "age" | "experience"
>;

const publicDeveloper: PublicDeveloper = {
    name: "Saad",
    age: 27,
    experience: 4
};

// email and password are not included.


// ============================================
// 5. OMIT<T, K>
// ============================================
// Removes selected properties from an existing type.
// Useful when excluding sensitive information.

type DeveloperWithoutCredentials = Omit<
    Developer,
    "email" | "password"
>;

const safeDeveloper: DeveloperWithoutCredentials = {
    name: "Saad",
    age: 27,
    experience: 4
};

// email and password are excluded from this type.


// ============================================
// 6. RECORD<K, T>
// ============================================
// Creates an object type with specific keys
// and a common value type.

type Role = "admin" | "developer" | "designer";

type Permissions = Record<Role, boolean>;

const permissions: Permissions = {
    admin: true,
    developer: true,
    designer: false
};

// All three keys are required.
// Every value must be boolean.


// Another Record example:
type DeveloperStatus = Record<string, boolean>;

const status: DeveloperStatus = {
    isAvailable: true,
    isRemote: true,
    isEmployed: false
};


// ============================================
// PRACTICAL EXAMPLE: API RESPONSE
// ============================================

// Imagine an API returning developer information.

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

const response: ApiResponse<PublicDeveloper> = {
    success: true,
    data: {
        name: "Saad",
        age: 27,
        experience: 4
    },
    message: "Developer loaded successfully"
};


// ============================================
// QUICK REVISION
// ============================================

// Partial<T>  -> Makes every property optional.
// Required<T> -> Makes every property required.
// Readonly<T> -> Prevents property reassignment.
// Pick<T, K>  -> Selects specific properties.
// Omit<T, K>  -> Removes specific properties.
// Record<K,T> -> Creates an object with defined keys
//                and a common value type.


// ============================================
// INTERVIEW QUESTIONS
// ============================================

// 1. What is the difference between Partial and Required?

// 2. What is the difference between Pick and Omit?

// 3. Does Readonly freeze an object at runtime?

// 4. Why is Record useful when defining permissions?

// 5. How would you create a type containing only
//    name and experience from Developer?

export{}