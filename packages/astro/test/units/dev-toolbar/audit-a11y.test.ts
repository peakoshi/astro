import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a11y } from '../../../dist/runtime/client/dev-toolbar/apps/audit/rules/a11y.js';

const missingAttributeRule = a11y.find((rule) => rule.code === 'a11y-missing-attribute')!;

function createElement(localName: string, attributes: string[]) {
	return {
		localName,
		hasAttribute: (name: string) => attributes.includes(name),
	} as unknown as Element;
}

describe('a11y-missing-attribute audit', () => {
	for (const attribute of ['title', 'aria-label', 'aria-labelledby']) {
		it(`does not report an object with only ${attribute}`, () => {
			assert.equal(missingAttributeRule.match!(createElement('object', [attribute])), false);
		});
	}

	for (const attribute of ['alt', 'aria-label', 'aria-labelledby']) {
		it(`does not report an area with only ${attribute}`, () => {
			assert.equal(missingAttributeRule.match!(createElement('area', [attribute])), false);
		});
	}

	it('reports an object with none of the naming attributes', () => {
		const element = createElement('object', []);
		assert.equal(missingAttributeRule.match!(element), true);
		const message = missingAttributeRule.message as (element: Element) => string;
		assert.match(message(element), /missing one of the following attributes/);
	});

	it('reports an img without alt', () => {
		assert.equal(missingAttributeRule.match!(createElement('img', [])), true);
	});
});
