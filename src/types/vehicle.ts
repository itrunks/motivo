export type FuelType='Petrol'|'Diesel'|'CNG'|'Hybrid'|'Electric';
export type TransmissionType='Manual'|'AMT'|'CVT'|'DCT'|'Torque Converter'|'Automatic';
export type BodyStyle='Hatchback'|'Premium hatchback'|'Sedan'|'Compact SUV'|'Mid-size SUV'|'Full-size SUV'|'MPV'|'MUV'|'Crossover';
export type PriorityKey='Safety'|'Mileage'|'Performance'|'Comfort'|'Features'|'Reliability'|'Service cost'|'Resale value'|'Space';
export const featureKeys=['ABS','ESC','Six airbags','ISOFIX','ADAS','TPMS','Wireless Apple CarPlay','Wireless Android Auto','Premium audio','Push-button start','Keyless entry','Remote engine start','Remote door lock','Ventilated seats','Auto-dimming IRVM','Rear camera','Rear wiper','Sunroof','Wireless charging','Rear sunshade'] as const;
export type FeatureKey=typeof featureKeys[number];
export interface Vehicle {
 id:string; brand:string; name:string; variant:string; bodyStyle:BodyStyle|null;
 fuel:FuelType|null; transmission:TransmissionType|null; priceLabel:string|null; priceLakhs:number|null;
 claimedMileage:string|null; realWorldMileage:string|null; engine:string|null; dataStatus:'approved'|'demo'|'quarantined';
 features?:Partial<Record<FeatureKey,boolean|null>>;
 priorityScores:Partial<Record<PriorityKey,number>>;
}
