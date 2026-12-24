"""Independent subsequence oracle based on positions of the middle letter.

Every increasing tuple of matching positions has a unique middle position.
Fixing that position leaves independent choices of the earlier and later
positions. Multiplying their counts, then summing over the middle positions,
counts every tuple once, including when several target letters are equal.
"""

from bisect import bisect_left
from functools import lru_cache


def check(s, target):
    """Return the total and counts grouped by the final index divided by 12.

    The final block may be shorter than 12. An empty target has no final
    position, so it is excluded.
    """
    if not target:
        raise ValueError("target must be nonempty")

    positions = {letter: [] for letter in target}
    for index, letter in enumerate(s):
        if letter in positions:
            positions[letter].append(index)

    @lru_cache(maxsize=None)
    def count(word, start, stop):
        """Count embeddings of word within the half-open range [start, stop)."""
        if not word:
            return 1
        if stop - start < len(word):
            return 0
        middle = len(word) // 2
        left, right = word[:middle], word[middle + 1:]
        choices = positions[word[middle]]
        # Leave room for all other letters, enforcing strictly increasing indices.
        first = bisect_left(choices, start + len(left))
        limit = bisect_left(choices, stop - len(right))
        if len(word) == 1:
            return limit - first
        return sum(
            count(left, start, pivot) * count(right, pivot + 1, stop)
            for pivot in choices[first:limit]
        )

    total = 0
    increments = []
    for start in range(0, len(s), 12):
        # An embedding appears in exactly the first prefix covering its end
        # and every longer prefix. Differences isolate each block's new ends.
        cumulative = count(target, 0, min(start + 12, len(s)))
        increments.append(cumulative - total)
        total = cumulative
    count.cache_clear()
    return total, increments


def _self_check():
    from itertools import combinations, product
    from math import comb
    from random import Random

    def compare(s, target):
        blocks = [0] * ((len(s) + 11) // 12)
        for indices in combinations(range(len(s)), len(target)):
            if ''.join(s[i] for i in indices) == target:
                blocks[indices[-1] // 12] += 1
        assert check(s, target) == (sum(blocks), blocks), (s, target)

    for n in range(7):
        for letters in product('AB', repeat=n):
            for length in range(1, 5):
                for word in product('AB', repeat=length):
                    compare(''.join(letters), ''.join(word))

    rng = Random(42)
    for n in (11, 12, 13, 15):
        for length in range(4, 8):
            s = ''.join(rng.choices('ABCD', k=n))
            indices = sorted(rng.sample(range(n - 1), length - 1)) + [n - 1]
            compare(s, ''.join(s[i] for i in indices))
            compare('A' * n, 'A' * length)
    for length in range(4, 8):
        expected = [comb(end, length) - comb(end - 12, length)
                    for end in range(12, 241, 12)]
        assert check('A' * 240, 'A' * length) == (comb(240, length), expected)


if __name__ == '__main__':
    _self_check()
    print('Self-checks passed.')
