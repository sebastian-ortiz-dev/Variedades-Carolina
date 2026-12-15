export function calculatePrices(priceNoRounded: number, base: number): number{
    const priceBase = priceNoRounded / base;
    const dividedRounded = Math.round(priceBase);

    return dividedRounded * base;
}