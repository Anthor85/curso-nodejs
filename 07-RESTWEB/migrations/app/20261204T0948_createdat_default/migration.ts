#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/36221cc917d08235d0a5c02c7d2539eb5a3c6d2bd961de0713815c4c300576a5/contract';
import endContract from '../../snapshots/36221cc917d08235d0a5c02c7d2539eb5a3c6d2bd961de0713815c4c300576a5/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/84919fd816ede197679930547c3bf9adbee8ea186571915a5914d1828bca0f30/contract';
import startContract from '../../snapshots/84919fd816ede197679930547c3bf9adbee8ea186571915a5914d1828bca0f30/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setNotNull({ schema: 'public', table: 'todo', column: 'createdAt' }),
      this.setDefault({
        schema: 'public',
        table: 'todo',
        column: col('createdAt', 'timestamp(3)', {
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
