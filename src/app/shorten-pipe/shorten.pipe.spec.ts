import { describe, expect, it } from "vitest";
import { ShortenPipe } from './shorten.pipe';

describe('ShortenPipe', () => {

    const pipe = new ShortenPipe();

    it('create an instance', () => {
        expect(pipe).toBeTruthy();
    });

    it("transform long text to be shortened with ellipsis", () => {

        // act
        const result = pipe.transform("blablablablablablablabla", 15);

        // assert
        expect(result).toBeTruthy();
        expect(result).toEqual("blablablablabla...");
    });

    it("should return the original text if text is shorter than the limit", () => {
        const result = pipe.transform("blablabla", 15);

        expect(result).toBeTruthy();
        expect(result).toEqual("blablabla");
    });

    it("should return an empty string if value is empty", () => {
        const result = pipe.transform('', 15);

        expect(result).toEqual('');
    });

    it("should return the original text if length equals the limit", () => {
        const exactText = "texttexttexttex";

        const result = pipe.transform(exactText, 15);

        expect(result).toEqual(exactText);
    });
});
