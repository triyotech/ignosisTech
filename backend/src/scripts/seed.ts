import { AppDataSource } from '../config/data-source';
import { Store } from '../entities/Store';
import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser';

async function seedFromCsv() {
    await AppDataSource.initialize();
    console.log('Connected to database. Starting CSV seed...');

    const storeRepo = AppDataSource.getRepository(Store);

    console.log('Clearing existing stores...');
    await storeRepo.query('TRUNCATE TABLE stores');

    const csvFilePath = path.join(__dirname, '../config/my_pois.csv');
    const BATCH_SIZE = 5000;
    let processedCount = 0;

    console.log(`Reading CSV from: ${csvFilePath}`);

    const startTime = Date.now();

    const processBatch = async (batch: Partial<Store>[]) => {
        // Use raw query or query builder for performance
        await storeRepo.createQueryBuilder()
            .insert()
            .into(Store)
            .values(batch)
            .execute();

        processedCount += batch.length;
        console.log(`Inserted ${processedCount} stores...`);
    };

    const stream = fs.createReadStream(csvFilePath)
        .pipe(csv());

    const currentBatch: Partial<Store>[] = [];

    for await (const row of stream) {
        // CSV columns: id, brand_name, latitude, longitude, status, state, city

        const store: Partial<Store> = {
            id: row.id,
            brand_name: row.brand_name || '?',
            latitude: parseFloat(row.latitude),
            longitude: parseFloat(row.longitude),
            state: row.state || 'Unknown',
            city: row.city || 'Unknown',
            status: row.status || 'Active',
            // metadata columns use defaults
        };

        if (isNaN(store.latitude!) || isNaN(store.longitude!)) {
            continue;
        }

        currentBatch.push(store);

        if (currentBatch.length >= BATCH_SIZE) {
            const batchToSave = [...currentBatch];
            currentBatch.length = 0;
            await processBatch(batchToSave);
        }
    }

    if (currentBatch.length > 0) {
        await processBatch(currentBatch);
    }

    const duration = (Date.now() - startTime) / 1000;
    console.log(`Seeding complete! Total: ${processedCount} stores. Duration: ${duration.toFixed(2)}s`);
    process.exit(0);
}

seedFromCsv().catch(err => {
    console.error('Error during seeding:', err);
    process.exit(1);
});
