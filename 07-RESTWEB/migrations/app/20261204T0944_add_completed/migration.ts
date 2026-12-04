#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/84919fd816ede197679930547c3bf9adbee8ea186571915a5914d1828bca0f30/contract';
import endContract from '../../snapshots/84919fd816ede197679930547c3bf9adbee8ea186571915a5914d1828bca0f30/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/cf47c4a91683d3ec750c679784786cbcfe0ff1ca82e8b999851789fbd4832126/contract';
import startContract from '../../snapshots/cf47c4a91683d3ec750c679784786cbcfe0ff1ca82e8b999851789fbd4832126/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'todo',
        column: col('completed', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
