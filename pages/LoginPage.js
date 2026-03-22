export class LoginPage{
    
    constructor(page){
        this.page = page;
        this.userName = page.locator("//input[@name='username']");
        this.password = page.locator("//input[@name='password']");
        this.loginBtn = page.getByRole('button', { name: 'Log In'});
    }

        async loginToApplication(username, pwd){
            await this.userName.fill(username);
            await this.password.fill(pwd);
            await this.loginBtn.click();
        }
}
