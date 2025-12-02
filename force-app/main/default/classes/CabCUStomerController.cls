public with sharing class CabCUStomerController {
    @AuraEnabled(cacheable=true)
    public static Boolean validateCredentials(String username, String password){
    
        {
            Boolean result;
            if(username== null || password== null){
                result=false;
            }
        List<Cab_Customer__c> con_list=[Select Id,Name,Username__c,Password__c From Cab_Customer__c Where Username__c=:username limit 1];
        if(con_list.size()==0){
            result=false;
        }
        else{
            if(con_list[0].Password__c==password){
                result=true;
            }
            else{
                result=false;
            }
        }
        return result;
    }

    }
    
}