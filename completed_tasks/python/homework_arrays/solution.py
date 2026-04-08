"""Решение homework_arrays.docx (12 задач)."""

from __future__ import annotations


def main() -> None:
    numbers = [12, 0, 5, -3, 0, 18, 5, 42, 7, 5, 10, 0, -11, 23]
    print("Исходный список:", numbers)

    # 1. append(999)
    task1 = numbers.copy()
    task1.append(999)
    print("1)", task1)

    # 2. remove 0 через while + remove
    task2 = numbers.copy()
    while 0 in task2:
        task2.remove(0)
    print("2)", task2)

    # 3. count(5)
    print("3)", numbers.count(5))

    # 4. перевернутая копия
    task4 = numbers[::-1]
    print("4)", task4)

    # 5. разделение на четные и нечетные
    evens = [n for n in numbers if n % 2 == 0]
    odds = [n for n in numbers if n % 2 != 0]
    print("5) evens =", evens)
    print("5) odds  =", odds)

    # 6. удалить числа < 10 через pop() в цикле
    task6 = numbers.copy()
    i = 0
    while i < len(task6):
        if task6[i] < 10:
            task6.pop(i)
        else:
            i += 1
    print("6)", task6)

    # 7. три минимальных числа без изменения исходного списка
    three_mins = sorted(numbers)[:3]
    print("7)", three_mins, "| исходный без изменений:", numbers)

    # 8. объединение через extend
    a = [1, 2, 3]
    b = [4, 5, 6]
    a.extend(b)
    print("8)", a)

    # 9. среднее и элементы > среднего
    avg = sum(numbers) / len(numbers)
    above_avg = [n for n in numbers if n > avg]
    print("9) avg =", round(avg, 2), "; > avg:", above_avg)

    # 10. удалить все максимальные значения
    task10 = numbers.copy()
    mx = max(task10)
    task10 = [n for n in task10 if n != mx]
    print("10)", task10)

    # 11. сначала отрицательные, потом остальные
    negatives = [n for n in numbers if n < 0]
    rest = [n for n in numbers if n >= 0]
    task11 = negatives + rest
    print("11)", task11)

    # 12. список заказов [id, цена]
    orders = [[101, 1500], [102, 2100], [103, 900], [104, 4300], [105, 900]]
    total = sum(price for _, price in orders)
    min_id, min_price = min(orders, key=lambda item: item[1])
    print("12) sum =", total, "; min_price =", min_price, "; min_id =", min_id)


if __name__ == "__main__":
    main()
