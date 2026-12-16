"""The mark for a terminal, as public/install shows it: quadrant blocks in truecolor, on the mark only.

    python3 brand/terminal-mark.py 13   # rows; prints them with real escapes

It draws armcade-mark-on-dark.svg from its geometry, copied below: the A (a stroke with round ends) in the sunset
gradient, cut by the five horizon arcs, and the play triangle in ink. Each cell is 2x2 quadrants; a quadrant is on
when most of it is covered, and a cell takes the mean colour of its main part, never mixed with the background, so
the edges stay sharp on any theme. A cut thinner than a quadrant is widened to one, or it would vanish, and lone
quadrants it leaves are dropped.
"""

import math
import sys

A = [(8, 56), (32, 10), (56, 56)]  # the A's path; stroke 11, round caps and join
A_HALF = 5.5
PLAY = [(26, 38), (26, 56), (42, 47)]  # the triangle; stroke 3, round join
PLAY_HALF = 1.5
INK = (241, 238, 251)
CUTS = [(31.1, 1.2), (37.3, 1.6), (43.5, 2.1), (49.8, 2.6), (55.6, 3.0)]  # M-2 y Q32 y+7.5 66 y, stroke width
SUNSET = [(0, (255, 210, 63)), (0.4, (255, 122, 61)), (0.72, (255, 61, 127)), (1, (155, 61, 255))]  # y 4 to 62
LEFT, TOP, RIGHT, BOTTOM = 2.5, 4.5, 61.5, 61.5  # what the strokes cover
# A terminal cell's width over its height: 0.44 in Noto Sans Mono, KDE's default monospace on Fedora and ArmadaOS,
# 0.52 in Hack, from each font's advance and line height.
CELL = 0.45

BLOCKS = {
    (0, 0, 0, 0): " ", (1, 1, 1, 1): "█", (1, 1, 0, 0): "▀", (0, 0, 1, 1): "▄", (1, 0, 1, 0): "▌", (0, 1, 0, 1): "▐",
    (1, 0, 0, 0): "▘", (0, 1, 0, 0): "▝", (0, 0, 1, 0): "▖", (0, 0, 0, 1): "▗", (1, 0, 1, 1): "▙", (1, 1, 1, 0): "▛",
    (1, 1, 0, 1): "▜", (0, 1, 1, 1): "▟", (1, 0, 0, 1): "▚", (0, 1, 1, 0): "▞",
}


def to_segment(p, a, b):
    """Distance from p to the segment ab."""
    (px, py), (ax, ay), (bx, by) = p, a, b
    dx, dy = bx - ax, by - ay
    t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)


def in_play(p):
    x, y = p
    edges = [(PLAY[i], PLAY[(i + 1) % 3]) for i in range(3)]
    signs = [(bx - ax) * (y - ay) - (by - ay) * (x - ax) for (ax, ay), (bx, by) in edges]
    inside = all(s >= 0 for s in signs) or all(s <= 0 for s in signs)
    return inside or min(to_segment(p, a, b) for a, b in edges) <= PLAY_HALF


def on_cut(p, min_width):
    if "--no-cuts" in sys.argv:
        return False
    x, y = p
    t = (x + 2) / 68  # the arcs run from x -2 to 66 and sag 7.5 at the control point: y + 15 t (1 - t)
    return any(abs(y - (y0 + 15 * t * (1 - t))) <= max(w, min_width) / 2 for y0, w in CUTS)


def sunset(y):
    f = max(0, min(1, (y - 4) / 58))
    for (f0, c0), (f1, c1) in zip(SUNSET, SUNSET[1:]):
        if f <= f1:
            k = (f - f0) / (f1 - f0)
            return tuple(c0[i] + (c1[i] - c0[i]) * k for i in range(3))
    return SUNSET[-1][1]


def main(rows):
    qh = (BOTTOM - TOP) / (rows * 2)
    qw = qh * CELL  # a quadrant is half a cell each way, so it has the cell's shape
    cols = math.ceil((RIGHT - LEFT) / (2 * qw))
    left = (LEFT + RIGHT) / 2 - cols * qw

    def sample(x, y):
        if in_play((x, y)):
            return "p", INK
        if min(to_segment((x, y), A[i], A[i + 1]) for i in range(2)) <= A_HALF and not on_cut((x, y), qh):
            return "a", sunset(y)
        return None

    def quadrant(qx, qy, n=5):
        pts = [(left + (qx + (i + 0.5) / n) * qw, TOP + (qy + (j + 0.5) / n) * qh) for i in range(n) for j in range(n)]
        hits = [h for h in (sample(x, y) for x, y in pts) if h]
        if len(hits) * 2 < n * n:
            return None, []
        kinds = [k for k, _ in hits]
        main_kind = max(set(kinds), key=kinds.count)
        return main_kind, [c for k, c in hits if k == main_kind]

    grid = {(qx, qy): quadrant(qx, qy) for qx in range(cols * 2) for qy in range(rows * 2)}
    # A quadrant of the A with fewer than two neighbours on is a step left by a cut or a round end: off.
    kind_at = {xy: k for xy, (k, _) in grid.items()}
    for (qx, qy), kind in kind_at.items():
        near = [kind_at.get((qx + dx, qy + dy)) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
        if kind == "a" and sum(k == "a" for k in near) < 2:
            grid[qx, qy] = (None, [])

    for cy in range(rows):
        line = ""
        for cx in range(cols):
            cell = [grid[cx * 2 + i % 2, cy * 2 + i // 2] for i in range(4)]
            kinds = [k for k, _ in cell if k]
            if not kinds:
                line += " "
                continue
            main_kind = max(set(kinds), key=kinds.count)
            colours = [c for k, cs in cell if k == main_kind for c in cs]
            r, g, b = (round(sum(c[i] for c in colours) / len(colours)) for i in range(3))
            line += f"\x1b[38;2;{r};{g};{b}m" + BLOCKS[tuple(int(k == main_kind) for k, _ in cell)]
        print(line.rstrip() + "\x1b[0m")


if __name__ == "__main__":
    main(int(sys.argv[1]))  # --no-cuts: without the horizon cuts, as the brand's small mark
