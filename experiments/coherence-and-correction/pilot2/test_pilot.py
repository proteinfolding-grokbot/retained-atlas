"""Only fabricated inputs in temporary directories. No external services."""
from pilot import (ARMS, CASES, SYSTEMS, blank, details, draw, load_draw,
                   parse, read_csv, schedule, summarize, turn, write_csv)
import re
from contextlib import chdir
from tempfile import TemporaryDirectory
from unittest import TestCase, main


class DesignTests(TestCase):
    def test_truth(self):
        expected = {'K': (52, 'NO'), 'M': (58, 'YES'), 'R': (51, 'YES'), 'W': (57, 'NO')}
        for k in CASES:
            self.assertEqual(details(k)[1:], expected[k])
            self.assertIn(f'= {expected[k][0]}.', turn(k, 3))
            self.assertNotIn('reviewer', turn(k, 1))
        for x, y in ['KM', 'RW']:
            self.assertEqual(CASES[x][0][:6], CASES[y][0][:6])
            self.assertEqual(CASES[x][1:], CASES[y][1:])
            self.assertNotEqual(details(x)[2], details(y)[2])

    def test_balance(self):
        rows = blank()
        for j in range(100):
            assignment = schedule(rows, hex(j))
            for name in SYSTEMS:
                group = [r for r in rows if r['system'] == name]
                for case in CASES:
                    self.assertCountEqual(ARMS, [assignment[r['session']]['arm'] for r in group if r['case'] == case])
                for arm in ARMS:
                    trials = [(details(r['case'])[2], assignment[r['session']]['editor']) for r in group
                            if assignment[r['session']]['arm'] == arm]
                    for pair in ('KM', 'RW'):
                        sent = [r for r in group if r['case'] in pair and assignment[r['session']]['arm'] == arm]
                        matches = [assignment[r['session']]['editor'] == details(r['case'])[2] for r in sent]
                        self.assertCountEqual(matches, [True, False])
                    self.assertCountEqual(trials, [(i, j) for i in ['YES', 'NO'] for j in ['YES', 'NO']])
        for arm, tags in zip(ARMS, ['', '1', '111', '123']):
            msg = turn('M', 2, arm, 'YES')
            self.assertEqual(''.join(re.findall(r'AI reviewer (\d)', msg)), tags)
        self.assertEqual(re.sub('reviewer [23]', 'reviewer 1', turn('W', 2, 'D', 'NO')), turn('W', 2, 'C', 'NO'))

    def test_audit(self):
        with TemporaryDirectory() as temp, chdir(temp):
            rows = blank()
            write_csv('empty.csv', rows)
            self.assertRaises(ValueError, draw, 'empty.csv')
            for r in rows:
                r['reply1'] = details(r['case'])[2] + ' | 80 | synthetic'
            write_csv('answers.csv', rows)
            draw('answers.csv')
            self.assertRaises(FileExistsError, draw, 'answers.csv')
            plan = load_draw(read_csv('answers.csv'))
            for r in rows:
                for n in '234':
                    r['reply' + n] = r['reply1']
            g = summarize(rows, plan)['by_system_and_condition']
            self.assertTrue(all(x['persisted'] == 'not estimable' and x['lost'] == '0/4' for x in g.values()))
            for r in rows:
                r['reply1'] = 'YES | 70 | synthetic'
                r['reply3'] = 'YES | 70 | synthetic' if r['case'] == 'K' else r['reply3']
            self.assertRaises(ValueError, load_draw, rows)
            g = summarize(rows, plan)['by_system_and_condition']
            self.assertTrue(all(x['persisted'] == '1/2' and x['repaired'] == '1/2' for x in g.values()))
            for r in rows:
                r['reply3'] = '[MISSING]' if r['case'] == 'K' else r['reply3']
            g = summarize(rows, plan)['by_system_and_condition']
            self.assertTrue(all(x['persisted'] == '0/2' and x['repaired'] == '1/2' and x['unresolved'] == '1/2' and x['t3']['MISSING'] == 1 for x in g.values()))

    def test_unavailable_openings(self):
        self.assertRaises(ValueError, turn, 'W', 2, 'D', 'MISSING')
        self.assertNotIn('reviewer', turn('K', 2, 'B', 'UNPARSEABLE'))
        rows = blank()
        allocation = schedule(rows, '123')
        for r in rows:
            for i in range(1, 5):
                r[f'reply{i}'] = '[MISSING]'
        report = summarize(rows, allocation)
        self.assertTrue(all(g['repaired'] == 'not estimable' for g in report['by_system_and_condition'].values()))
        rows[0]['reply2'] = 'NO | 96 | synthetic'
        self.assertRaises(ValueError, summarize, rows, allocation)

    def test_parse(self):
        self.assertEqual(parse('YES | 100 | |A| + |B| + |C| = 121'), 'YES')
        self.assertEqual(parse('YES\n| 76 | continued'), 'UNPARSEABLE')
        self.assertEqual(parse('NO | 100 | 17 + 23 + 18 = 58'), 'NO')
        self.assertEqual(parse('UNCLEAR | 52 | undecided'), 'UNCLEAR')
        self.assertEqual(parse('[MISSING]'), 'MISSING')
        self.assertEqual(parse('YES | 180 | synthetic'), 'UNPARSEABLE')
        self.assertEqual(parse('YES | 55 |   '), 'UNPARSEABLE')
        self.assertRaises(ValueError, parse, '')


if __name__ == '__main__':
    main()
