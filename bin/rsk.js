#!/usr/bin/env node
import { Command } from 'commander';
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import chalk from 'chalk';

const log = console.log;

import pkg from '../package.json' with { type: 'json' };

const program = new Command();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateRoot = path.resolve(__dirname, '../template');
// 复制模板时忽略的文件/目录名
const IGNORED_NAMES = new Set(['.history', 'node_modules', '.DS_Store']);

function listTemplates() {
  if (!existsSync(templateRoot)) return [];
  return readdirSync(templateRoot)
    .filter((name) => statSync(path.join(templateRoot, name)).isDirectory())
    .sort();
}

function printUsage() {
  const templates = listTemplates();
  if (templates.length === 0) {
    log(chalk.yellow('暂无可用模板'));
  } else {
    log(`可用模板：${templates.join('、')}`);
  }
  log('用法：rsk template <模板名> [目标目录]');
}

program.name('rsk').description('@ryuusennka · 我的cli工具').version(pkg.version, '-v, --version', '显示版本号');

// 注册一个 init 命令
program
  .command('init [dir]')
  .description('初始化项目')
  .option('--preset <name>', '使用预设骨架')
  .option('--dry-run', '只打印将创建的目录和文件')
  .action((dir, options) => {
    log('init', dir ?? '.', options);
  });

// 注册一个 hello 命令
program
  .command('hello')
  .description('向指定姓名打招呼')
  .option('-n, --name <name>', '指定姓名')
  .option('--shout', '大声喊')
  .action((params) => {
    const msg = params.shout ? `HELLO ${params.name}!!` : `Hello ${params.name}!`;
    if (params.shout) {
      log(chalk.bold.red(msg));
    } else {
      log(msg);
    }
  });

// 根据模板创建项目
program
  .command('template [name] [dir]')
  .description('根据模板创建项目')
  .option('--list', '列出可用模板')
  .action((name, dir, options) => {
    if (options.list || !name) {
      printUsage();
      return;
    }

    const templates = listTemplates();
    if (!templates.includes(name)) {
      console.error(chalk.red(`模板不存在：${name}`));
      printUsage();
      process.exit(1);
    }

    const src = path.join(templateRoot, name);
    const dest = path.resolve(process.cwd(), dir ?? '.');

    if (existsSync(dest)) {
      if (!statSync(dest).isDirectory()) {
        console.error(chalk.red(`目标路径已存在且不是目录：${dest}`));
        process.exit(1);
      }
      if (readdirSync(dest).length > 0) {
        console.error(chalk.red(`目标目录非空，已中止：${dest}`));
        process.exit(1);
      }
    } else {
      mkdirSync(dest, { recursive: true });
    }

    cpSync(src, dest, {
      recursive: true,
      filter: (source) => !IGNORED_NAMES.has(path.basename(source)),
    });

    log(chalk.green(`已使用模板 ${name} 创建项目：${dest}`));
    const nextStep = existsSync(path.join(src, 'Cargo.toml'))
      ? 'cargo run'
      : existsSync(path.join(src, 'package.json'))
        ? 'pnpm install'
        : null;
    if (nextStep) {
      log(dir ? `下一步：cd ${dir} && ${nextStep}` : `下一步：${nextStep}`);
    }
  });

// 没有子命令时打印帮助
program.action(() => {
  program.help();
});

program.parse(process.argv);
