package main

import "core:fmt"
import "core:os"
import "core:strconv"
import "core:strings"

Group :: struct {
	count: int,
	value: int,
}

main :: proc() {
	buf, err := os.read_entire_file("./day-1-input.txt", context.allocator)
	if err != nil {
		panic("Failed to read file")
	}
	defer delete(buf)

	ss := strings.fields(string(buf[:]))
	fq := make(map[int]int)
	defer delete(fq)

	for s in ss {
		num, ok := strconv.parse_int(s, 10)
		if (!ok) {
			return
		}

		if (num not_in fq) {
			fq[num] = 0
		}
		fq[num] += 1
	}

	fG := Group {
		count = max(int),
	}
	sG := Group {
		count = max(int),
	}
	tG := Group {
		count = max(int),
	}

	for n, c in fq {
		if c < fG.count {
			tG = sG
			sG = fG
			fG = Group{c, n}
		} else if c < sG.count {
			tG = sG
			sG = Group{c, n}
		} else if c < tG.count {
			tG = Group{c, n}
		}
	}

	fmt.println(fG.value * sG.value * tG.value)
}
