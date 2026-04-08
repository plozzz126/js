"""Решение homework_spiski_kortezhi.docx (A1-A15, B1-B5, C1-C5)."""

from __future__ import annotations


def section_a() -> None:
    print("=== Часть A (списки) ===")

    nums = [3, 10, 7, 2, 15]
    print("A1 sum:", sum(nums))

    arr = [5, 2, 9, 1]
    arr.sort()
    print("A2 sorted:", arr, "min:", arr[0], "max:", arr[-1])

    user_numbers = [8, 12, 4, 10, 6]  # имитация ввода 5 чисел
    print("A3 avg:", sum(user_numbers) / len(user_numbers))

    names = ["Aruzhan", "Ali", "Madina", "Ruslan", "Tom"]
    print("A4 names > 5:", [name for name in names if len(name) > 5])

    to_clean = [3, 11, 5, 20, 9, 15]
    to_clean = [n for n in to_clean if n >= 10]
    print("A5 remove < 10:", to_clean)

    grades = [50, 75, 90, 100, 60]
    print("A6 count >= 80:", len([g for g in grades if g >= 80]))

    print("A7 merged:", [1, 2, 3] + [4, 5, 6])

    squares = [10, 20, 30, 40, 50]
    for i, value in enumerate(squares):
        squares[i] = value * value
    print("A8 squares:", squares)

    words = ["cat", "encyclopedia", "book", "python"]
    print("A9 longest:", max(words, key=len))

    vals = [1, None, 4, None, 9]
    vals = [x for x in vals if x is not None]
    print("A10 without None:", vals)

    print("A11 count 1:", [1, 2, 1, 2, 3, 1].count(1))

    reverse_src = [7, 8, 9, 10]
    reverse_copy = reverse_src[::-1]
    print("A12 reverse copy:", reverse_copy)

    insert_list = [10, 20, 30]
    insert_list.insert(1, 999)
    print("A13 insert 999:", insert_list)

    n = 7  # имитация ввода N
    print("A14 1..N:", list(range(1, n + 1)))

    prices = [500, 1200, 2500, 800, 1000]
    print("A15 sum >= 1000:", sum(p for p in prices if p >= 1000))


def section_b() -> None:
    print("\n=== Часть B (кортежи) ===")

    colors = ("red", "green", "blue", "black")
    print("B1 first/last:", colors[0], colors[-1])

    point = (4, 7)
    x, y = point
    print("B2 x, y:", x, y)

    tpl = tuple([1, 2, 3])
    print("B3:", tpl, type(tpl))

    students = [("Dias", 18, 92), ("Aruzhan", 17, 88), ("Madina", 19, 95)]
    print("B4 score >= 90:", [name for name, _, score in students if score >= 90])

    nums = (1, 3, 5, 7)
    print("B5:", "Есть" if 5 in nums else "Нет")


def section_c() -> None:
    print("\n=== Часть C (повышенная сложность) ===")

    raw = "10 20 30 40"
    values = [int(x) for x in raw.split()]
    print("C1 sum:", sum(values))

    goods = [("Milk", 500), ("Bread", 200), ("Cheese", 1200)]
    print("C2 price > 500:", [name for name, price in goods if price > 500])

    words = ["python", "a", "book", "algorithm", "hi"]
    print("C3 sorted by length:", sorted(words, key=len))

    students = [("Dias", [90, 80, 75]), ("Aruzhan", [100, 95]), ("Madina", [70, 85, 90])]
    print("C4 averages:")
    for name, marks in students:
        avg = sum(marks) / len(marks)
        print(f"  {name}: {avg:.2f}")

    sentence = "python is fun and python is readable"
    words = sentence.split()
    words_tuple = tuple(words)
    unique_count = len(set(words_tuple))
    print("C5 tuple:", words_tuple)
    print("C5 unique words:", unique_count)


def main() -> None:
    section_a()
    section_b()
    section_c()


if __name__ == "__main__":
    main()
