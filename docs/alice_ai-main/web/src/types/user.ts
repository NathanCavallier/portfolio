export interface IUser {
    username: string;
    email: string;
    password: string;
    createdAt?: Date;
}

export interface IUserMethods {
    matchPassword(enteredPassword: string): Promise<boolean>;
}