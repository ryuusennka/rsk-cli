#!/usr/bin/env node
import { Command } from 'commander';
import { spawnSync } from 'node:child_process';

import chalk from 'chalk';

const log = console.log;

import pkg from '../package.json' with { type: 'json' };

const program = new Command();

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

program
  .command('test')
  .description('执行 pnpm create vite')
  .action(() => {
    const result = spawnSync('pnpm', ['create', 'vite'], {
      stdio: 'inherit', // 关键：子进程直接接管 stdin/stdout/stderr
    });
    if (result.error) {
      console.error(result.error.message);
      process.exit(1);
    }
    process.exit(result.status ?? 0);
  });

// 没有子命令时打印帮助
program.action(() => {
  program.help();
});

program.parse(process.argv);
