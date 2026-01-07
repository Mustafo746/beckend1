import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({"name":"product"})

export class Product {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({ nullable: false })
    title:string;

    @Column({ nullable: true })
    desc:string;
}
