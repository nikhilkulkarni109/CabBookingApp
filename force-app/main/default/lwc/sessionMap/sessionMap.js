import { LightningElement } from 'lwc';

export default class SessionMap extends LightningElement {

        markersTitle;
        mapCenter;
        mapMarkers = [
            {
                location: {
                    City: 'Pune',
                    State: 'Maharashtra',
                    Street: 'MG Road'
                },
                title: 'Pune Pick Up Point',
                description:
                    'Premium Intercity cabs ,Pune.'

            },
            {
                location: {
                    City: 'Pune',
                    State: 'Maharashtra',
                    Street: 'MG Road'
                },
                title: 'Pune Pick Up Point',
                description:
                    'Premium Intercity cabs ,Pune.',
                    },
            {
                location: {
                    City: 'Mumbai',
                    State: 'Maharashtra',
                    Street: 'Andheri East'
                },
                title: 'Mumbai Pick Up Point',
                description:
                    'Premium Intercity cabs ,Mumbai.',
            },
            {
                location: {
                    City: 'Nagpur',
                    State: 'Maharashtra',
                    Street: 'Sitabuldi'
                },
                title: 'Nagpur Pick Up Point',
                description:
                    'Premium Intercity cabs ,Nagpur.',
            },
            {
                location: {
                    City: 'Nashik',
                    State: 'Maharashtra',
                    Street: 'Nashik Road'
                },
                title: 'Nashik Pick Up Point',
                description:
                    'Premium Intercity cabs ,Nashik.',
            },
        ];
            
            markersTitle = 'Available Cab Locations';
            mapCenter = {
                location: { Latitude: '19.7515', Longitude: '75.7139' }
            }
}