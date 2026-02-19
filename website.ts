import { faker } from '@faker-js/faker';

interface Page {
    pageTitle: string;
    accessRole: UserRole;
}

type UserRole = 'admin' | 'manager' | 'buyer';

const rolePriority: { [K in UserRole]: number } = {
    admin: 3,
    manager: 2,
    buyer: 1
};

class User {
    constructor(
        public username: string, 
        public password: string, 
        public role: UserRole
    ) {}
}

class Authorization {

    private users: User[] = [
    new User('anna22', 'admin123', 'admin'),
    new User('mark890', 'manager123', 'manager'),
    new User('bob456', 'buyer123', 'buyer')
    ];

    private _currentUser: User | null = null;

    constructor() {
        this.generateFakeUsers(10);
    }

    private generateFakeUsers(count: number): void {
        for (let i = 0; i < count; i++) {
            const username = faker.internet.username();
            const password = faker.internet.password();
            const role: UserRole = faker.helpers.arrayElement(['admin', 'manager', 'buyer']);
            this.users.push(new User(username, password, role));
        }

        console.log(`Added ${count} random users`);
    }

    public get currentUser(): User | null {
        return this._currentUser;
    }

    login(username: string, password: string): void {
        const foundUser = this.users.find(function(user) {
            return user.username === username;
        });
        if (foundUser && foundUser.password === password) {
            this._currentUser = foundUser;
            console.log(`You logged in as ${username}`);
        } else {
            console.log(`Failed to log in user: ${username}`);
        }
    }
    register(username: string, password: string, role: UserRole): void {
        const registeredUser = this.users.find(function(user) {
            return user.username === username;
        });
        if (registeredUser) {
            console.log('User with this username already exists');
        } else {
            const newUser = new User(username, password, role);
            this.users.push(newUser);
            console.log('User registered successfully');
        }
    }

    public showAllUsers(): void {
    console.log("All registered users:");
    this.users.forEach(function(user) {
        console.log(`User: ${user.username}, Role: ${user.role}, Password: ${user.password}`);
    });
}
}

class Website {
    public name: string;
    public auth: Authorization = new Authorization();

    private pages: Page[] = [
    { pageTitle: 'Archive', accessRole: 'admin' },
    { pageTitle: 'Orders', accessRole: 'manager' },
    { pageTitle: 'Products', accessRole: 'buyer' },
    { pageTitle: 'Settings', accessRole: 'admin' }
    ];

    public addPage(title: string, role: UserRole): void {
        const newPage: Page = { pageTitle: title, accessRole: role };
        this.pages.push(newPage);
        console.log(`Page ${title} added successfully`);
    }

    constructor(name: string) {
        this.name = name;
    }
    
    navigate(pageTitle: string): void {
        const foundPage = this.pages.find(function(page) {
            return page.pageTitle === pageTitle;
        });
        if (foundPage && this.auth.currentUser && rolePriority[this.auth.currentUser.role] >= rolePriority[foundPage.accessRole]) {
            console.log(`You are now on page: ${pageTitle}`);
        } else if (this.auth.currentUser === null) {
            console.log(`You are not logged in.`);
        } else if (!foundPage) {
            console.log(`Page ${pageTitle} not found`);
        } else {
            console.log(`You do not have permission to access page: ${pageTitle}`);
        }
    } 
}

const mySite = new Website('My Website');

mySite.addPage('Edit', 'manager'); 

mySite.navigate('Orders');

mySite.auth.login('mark890', 'admin123');
mySite.auth.login('mark890', 'manager123');

mySite.auth.login('bob456', 'buyer123');
mySite.navigate('Settings');  

mySite.auth.register('mark890', 'pass', 'buyer');

mySite.auth.register('qwerty', 'asdf', 'manager');
mySite.auth.login('qwerty', 'asdf');
mySite.navigate('Orders');
mySite.navigate('Settings');
mySite.navigate('Edit');

mySite.auth.register('vshyshkina', 'Password1', 'admin');
mySite.auth.login('vshyshkina', 'Password1');
mySite.navigate('Orders');
mySite.navigate('Settings');

mySite.navigate('News');

mySite.auth.showAllUsers();
