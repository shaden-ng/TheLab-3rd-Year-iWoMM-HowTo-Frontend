export interface User {
    id: string;             
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    profilePicture: string;
    isPremium: boolean
    isCreator: boolean
    isAdmin: boolean
}