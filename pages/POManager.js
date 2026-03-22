import { LoginPage } from './LoginPage'
import { HomePage } from './HomePage'
import { RegistrationPage } from './RegistrationPage'

export class POManager{

    constructor(page){
        this.page = page;
        this.homePage = new HomePage(this.page);
        this.loginPage = new LoginPage(this.page);
        this.registrationPage = new RegistrationPage(this.page);
    }

    getHomepage(){
        return this.homePage;
    }

    getLoginpage(){
        return this.loginPage;
    }

    getRegistrationpage(){
        return this.registrationPage;
    }
}
