import Name from '@salesforce/schema/Cab_Reservation__c.Name';
import TRAVELDATE from '@salesforce/schema/Cab_Reservation__c.Travel_Date_Time__c';
import TRAVELFROM from '@salesforce/schema/Cab_Reservation__c.Travel_From__c';
import TRAVELTO from '@salesforce/schema/Cab_Reservation__c.Travel_To__c';
import { LightningElement } from 'lwc';
export default class CabReservationComp extends LightningElement {
        objectApiName = 'Cab_Reservation__c';
        openModalPopup = false;
        recordId;
        fields = [ Name, TRAVELDATE, TRAVELFROM, TRAVELTO ];
        handelsubmit(){
                const ShowToastEvent = new ShowToastEvent({
                        title: 'Success',
                        message: 'Cab Reservation Created Successfully',
                        variant: 'success'
                });
                this.dispatchEvent(ShowToastEvent);
                
        }        handleSuccess(event){

                this.recordId = event.detail.id;
                console.log("ID"+this.recordId);
        }
        CloseModal()
        {
        this.openModalPopup=false;
        }
}