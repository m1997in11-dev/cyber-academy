def review(expected, observed):
    return {key: ('PASS' if observed[key] == value else 'FAIL')
            if key in observed else 'NOT_TESTED'
            for key, value in expected.items()}

if __name__ == '__main__':
    print(review({'guest':401,'owner':200}, {'guest':401}))
