import { Entity, PrimaryColumn, Column, Index, CreateDateColumn, UpdateDateColumn, BeforeInsert, BeforeUpdate } from 'typeorm';
import { randomUUID } from 'crypto';

@Entity('stores')
export class Store {
    @PrimaryColumn({ type: 'varchar', length: 100 })
    id: string;

    @Column({ length: 100, name: 'brand_name' })
    @Index()
    brand_name: string;

    @Column('double')
    @Index()
    latitude: number;

    @Column('double')
    @Index()
    longitude: number;

    @Column({ length: 100 })
    @Index()
    state: string;

    @Column({ length: 100 })
    city: string;

    @Column({ length: 50 })
    @Index()
    status: string;

    // Metadata tracking requested by USER
    @Column({ type: 'varchar', default: 'system' })
    createdBy!: string;

    @Column({ type: 'varchar', default: 'system' })
    updatedBy!: string;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP(6)', precision: 6 })
    createdAt!: Date;

    @UpdateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP(6)',
        onUpdate: 'CURRENT_TIMESTAMP(6)',
        precision: 6,
    })
    updatedAt!: Date;

    // UUID generation requested by USER
    @BeforeInsert()
    async generateUUID() {
        if (!this.id) {
            this.id = randomUUID();
        }
    }

    @BeforeUpdate()
    async updateTimestamp() {
        // Optional: Custom update logic
    }
}
