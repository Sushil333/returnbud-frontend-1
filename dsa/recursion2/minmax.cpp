// #include <iostream>
// using namespace std;

// void minmax(int arr[], int size, int &minVal, int &maxVal) {
//     if (size == 0) return;

//     if (arr[size - 1] < minVal) minVal = arr[size - 1];
//     if (arr[size - 1] > maxVal) maxVal = arr[size - 1];

//     minmax(arr, size - 1, minVal, maxVal);
// }

// int main() {
//     int n;
//     cin >> n;
//     int arr[n];
//     for (int i = 0; i < n; i++) cin >> arr[i];

//     int minVal = arr[0];
//     int maxVal = arr[0];

//     minmax(arr, n, minVal, maxVal);

//     cout << "Minimum: " << minVal << endl;
//     cout << "Maximum: " << maxVal << endl;

//     return 0;
// }


#include <iostream>
#include <utility>  // for pair
using namespace std;

pair<int, int> minmax(int arr[], int size) {
    if (size == 1)
        return {arr[0], arr[0]};

    auto res = minmax(arr, size - 1);
    int minVal = res.first;
    int maxVal = res.second;

    if (arr[size - 1] < minVal) minVal = arr[size - 1];
    if (arr[size - 1] > maxVal) maxVal = arr[size - 1];

    return {minVal, maxVal};
}

int main() {
    int n;
    cin >> n;
    int arr[n];
    for (int i = 0; i < n; i++) cin >> arr[i];

    auto result = minmax(arr, n);

    cout << "Minimum: " << result.first << endl;
    cout << "Maximum: " << result.second << endl;
    return 0;
}
