import { beforeEach, describe, expect, test as spec } from 'bun:test';

import type { Parameters } from '#create-rule-parameters';
import { createRule } from '#utils/create-rule/create-rule.ts';

describe('Create Rule', () => {
  let rule: Function;

  beforeEach(() => {
    rule = async (parameters: Parameters) => {
      const { selector } = parameters;

      const result = await createRule({ selector });

      expect(result.selector).toEqual(`&${selector}`);
      expect(result.type).toEqual('rule');

      return result;
    };
  });

  spec('should create an object with selector', async () => {
    await rule({ selector: ':any-nested-css-selector' });
  });
});
