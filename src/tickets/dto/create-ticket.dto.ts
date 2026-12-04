import { IsNumber, IsOptional, IsPositive, Matches, Min, MinLength, validate } from 'class-validator';


export class CreateTicketDto 
{   
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[A-Z]{3}$/)
    licencePlate:string
     @IsNumber()
     @IsPositive()
    speed:number

    @IsNumber()
    @Min(0)
    fine:number

    @IsOptional()
    active?:boolean
}
