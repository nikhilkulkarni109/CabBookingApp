import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { LightningElement } from 'lwc';


export default class UserSignup extends LightningElement {
    showForm=false;
    handleSuccess(event)  {
        event.preventDefault();
        const showToastEvent = new ShowToastEvent({
            title: 'Signup Successful',
            message: 'You have signed up successfully!',
            variant: 'success'
        });
        this.dispatchEvent(showToastEvent);

    }
    handleSignUp(){
    this.showForm=true;
    }
    handleSubmit(){
    let cmpDef={componentDef:"c:signin"};
    let encodedDef=btoa(JSON.stringify(cmpDef));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url:'/one/one.app#'+ encodedDef
            }
        });
            
    }
}