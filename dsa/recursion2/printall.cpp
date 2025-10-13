#include <iostream>
using namespace std;

void printall(int arr[], int size, int index) {
    if (size == index) return;
    cout << arr[index] << " ";
    printall(arr, size, index + 1);
}

void printallrev(int arr[], int size, int index) {
    if (size == index) return;
    printallrev(arr, size, index + 1);
    cout << arr[index] << " ";
}

int main() {
    int n;
    cin >> n;
    int arr[n];
    for (int i = 0; i < n; i++) cin >> arr[i];
    printall(arr, n, 0);
    cout << endl;
    printallrev(arr, n, 0);
    return 0;
}
