import { expect, it, test } from "vitest";
import { decimalToCents } from "./decimalToCents.js";

test.each([
    { money: 3.00   , cents: 300    },
    { money: 1050.00, cents: 105000 },
    { money: 19.99  , cents: 1999   },
    { money: 1.9998 , cents: 200    },
    { money: 1.9912 , cents: 199    },
])("should return $cents cents for R$ $money", ({money, cents}) => {
    expect(decimalToCents(money)).toBe(cents);
})
