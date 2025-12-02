trigger SendEmailtoDriver on Delivery_Item__c (after insert, after update) {
    List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

for (Delivery_Item__c item : Trigger.New)
{

        if(ditem.Driver_Email_ID__c != null)
        {
            Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();
            
            List<String> sendTo = new List<String>();
            sendTo.add(ditem.Driver_Email_ID__c);
            mail.setToaddresses(sendTo);
            mail.setSubject('Delivery Item Notification');
            String Body = 'Dear Driver,<br/><br/>';
            Body += 'Delivery Item Name- '+ ditem.Name + '<br/>'+
            'Delivery item Quantity- '+ ditem.Quantity__c + '<br/>'+
            'Delivery item Status- '+ ditem.Delivery_Item_Status__c + '<br/>'+
            'Delivery item Delivery Date- '+ ditem.Delivery_Date__c + '<br/>'+
            'Delivery item priority- '+ ditem.Delivery_Item_Priority__c + '<br/>'+
            'Customer Name- '+ ditem.Customer_Name__c + '<br/>'+
            'Customer Address- '+ ditem.Customer_Address__c + '<br/>'+
            mail.setHtmlBody(Body);

            mail.add(mail);

}
}
Messaging.sendEmail(mails);
}