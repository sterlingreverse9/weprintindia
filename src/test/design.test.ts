import { describe,it,expect } from 'vitest';
import { fileError,MAX_DESIGN_BYTES,lowResolution,orderSchema } from '../lib/design';
describe('design rules',()=>{
 it('accepts PNG and JPG up to 10 MB',()=>{expect(fileError({type:'image/png',size:MAX_DESIGN_BYTES})).toBeNull();expect(fileError({type:'image/jpeg',size:100})).toBeNull();expect(fileError({type:'image/png',size:MAX_DESIGN_BYTES+1})).not.toBeNull();expect(fileError({type:'image/svg+xml',size:100})).not.toBeNull()});
 it('warns when artwork is low resolution at its selected print size',()=>{expect(lowResolution(600,600,1)).toBe(true);expect(lowResolution(1800,1800,1)).toBe(false);expect(lowResolution(1800,1800,1.5)).toBe(true)});
 it('requires image rights and valid order details',()=>{const details={name:'Test Customer',phone:'9876543210',address:'Sample street, Mumbai 400001',quantity:1,rights:true};expect(orderSchema.safeParse(details).success).toBe(true);expect(orderSchema.safeParse({...details,rights:false}).success).toBe(false);expect(orderSchema.safeParse({...details,quantity:0}).success).toBe(false);expect(orderSchema.safeParse({...details,phone:'123'}).success).toBe(false)});
});
