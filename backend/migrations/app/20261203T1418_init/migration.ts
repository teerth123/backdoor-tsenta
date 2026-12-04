#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9d911f7882a6c7bc009d70b6920b2c1b277315ca2873248a8740f91012bb2af9/contract';
import endContract from '../../snapshots/9d911f7882a6c7bc009d70b6920b2c1b277315ca2873248a8740f91012bb2af9/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'AgentRun',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('history', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('jobId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('retries', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('NotStarted'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('success', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'AgentRun_status_check_94d0244e',
            sql`"status" IN ('Done', 'InProgress', 'NeedHelp', 'Failed', 'NotStarted')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Application',
        columns: [
          col('appliedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('jobId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('Applied'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Application_status_check_46bfcb49',
            sql`"status" IN ('Applied', 'Interview', 'Rejected', 'Offer')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Job',
        columns: [
          col('CTC', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('Company', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('Extra', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('age', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('designation', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('experienceRequired', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiryDate', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('keywords', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('Extra', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('github', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('linkedIn', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('resume', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Application',
        constraint: 'Application_userId_jobId_key',
        columns: ['userId', 'jobId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_github_key',
        columns: ['github'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_linkedIn_key',
        columns: ['linkedIn'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_resume_key',
        columns: ['resume'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AgentRun',
        index: 'AgentRun_jobId_idx_623c8f77',
        columns: ['jobId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AgentRun',
        index: 'AgentRun_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_jobId_idx_623c8f77',
        columns: ['jobId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AgentRun',
        foreignKey: {
          name: 'AgentRun_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AgentRun',
        foreignKey: {
          name: 'AgentRun_jobId_fkey',
          columns: ['jobId'],
          references: { schema: 'public', table: 'Job', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Application',
        foreignKey: {
          name: 'Application_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Application',
        foreignKey: {
          name: 'Application_jobId_fkey',
          columns: ['jobId'],
          references: { schema: 'public', table: 'Job', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
