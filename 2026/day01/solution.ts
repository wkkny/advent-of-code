export function part1(input: string) {
    return input.length;
}

export function part2(input: string) {
    return input.length;
}

if (import.meta.main) {
    const path = `${import.meta.dir}/input.txt`;
    const input = await Bun.file(path).text();

    console.log("Part 1:", part1(input));
    console.log("Part 2:", part2(input));
}