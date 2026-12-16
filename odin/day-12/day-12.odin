package main

import "core:os"

main :: proc() {
	buf, err := os.read_entire_file("./day-12-input.txt", context.allocator)
	if err != nil {
		panic("Failed to read file")
	}
	defer delete(buf)


}
