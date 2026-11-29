def classify(expected, observed, authorized=True):
    if not authorized or observed is None:
        return 'INCONCLUSIVE'
    return 'VERIFIED' if expected == observed else 'FINDING'

if __name__ == '__main__':
    print(classify(401, 401))
    print(classify(401, 200))
