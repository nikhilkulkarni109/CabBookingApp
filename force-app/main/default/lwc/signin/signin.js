import validateCredentials from '@salesforce/apex/CabCUStomerController.validateCredentials';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { LightningElement } from 'lwc';
export default class Signin extends LightningElement {
UsernameValue;
PasswordValue;
handleUsername(event)
{
this.UsernameValue=event.target.value;
}
handlePassword(event)
{
this.PasswordValue=event.target.value;
}
handleLogin()
{
validateCredentials({username:this.UsernameValue,password:this.PasswordValue})
.then(result=>{
if(result){
            let cmpDef={componentDef:"c:sessionMap"};
            let encodedDef=btoa(JSON.stringify(cmpDef));
                this[NavigationMixin.Navigate]({
                    type: 'standard__webPage',
                    attributes: {
                        url:'/one/one.app#'+ encodedDef
                    }
                });
        const showToastEvent = new ShowToastEvent({
            title: 'Success',
            message: 'You have sign in successfully!',
            variant: 'success'
        });
        this.dispatchEvent(showToastEvent);
        console.log('result')

    }
            else{
                console.log('result')
        const showToastEvent = new ShowToastEvent({
            title: 'Signin Failed',
            message: 'Invalid username or password.',
            variant: 'error'
        });
        this.dispatchEvent(showToastEvent);
    }
})

}
}