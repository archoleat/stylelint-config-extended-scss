import { beforeEach, describe, expect, test as spec } from 'bun:test';

import type { Parameters } from '#create-at-rule-parameters';
import { createAtRule } from '#utils/create-at-rule/create-at-rule.ts';

describe('Create At Rule', () => {
  let atRule: Function;

  beforeEach(() => {
    atRule = async (parameters: Parameters) => {
      const result = await createAtRule(parameters);

      expect(result.name).toBeTypeOf('string');
      expect(result.hasBlock).toBeTypeOf('boolean');
      expect(result.type).toEqual('at-rule');

      return result;
    };
  });

  spec('should create an object with a block', async () => {
    await atRule({ name: 'test-rule-1', hasBlock: true });
  });

  spec('should create an object without a block', async () => {
    await atRule({ name: 'test-rule-2', hasBlock: false });
  });
});
